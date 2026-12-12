<?php

namespace App\Http\Controllers;

use App\Models\Donation;
use App\Models\DonationCase;
use App\Models\DonationEvent;
use App\Services\PriorityService;
use App\Support\Api;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

/**
 * Public donor portal API (no authentication).
 *
 * Everything returned here is either aggregated or deliberately public:
 * a pseudonym, a story, a need, a progress figure and the event log of a
 * pledge. Household identifiers, names, phones and addresses never leave
 * this class.
 *
 * Routes live in routes/portal.php and are NOT registered by default — see
 * docs/donor-portal/README.md before enabling them in production.
 */
class PortalController extends Controller
{
    private const STAGES = ['received', 'verified', 'procured', 'delivered', 'confirmed'];

    /** GET /portal/cases?region=&category=&q=&sort=need|gap|urgent&page=&pageSize= */
    public function index(Request $request): JsonResponse
    {
        $sort = (string) $request->query('sort', 'need');
        $q = trim((string) $request->query('q', ''));

        $query = DonationCase::published()
            ->with('organisation:id,name')
            ->when($request->query('region'), fn ($b, $r) => $b->where('region_id', $r))
            ->when($request->query('category'), fn ($b, $c) => $b->where('category', $c))
            ->when($q !== '', fn ($b) => $b->where(fn ($w) => $w
                ->where('headline_ar', 'like', '%'.$q.'%')
                ->orWhere('headline_en', 'like', '%'.$q.'%')
                ->orWhere('id', $q)));

        match ($sort) {
            'gap' => $query->orderByRaw('(target_amount - raised_amount) desc'),
            'urgent' => $query->orderBy('closes_at'),
            default => $query->orderByDesc('priority_score'),
        };

        $page = $query->paginate(min(50, $request->integer('pageSize', 12)));

        return Api::page($page, fn (DonationCase $c) => $this->publicCase($c), [
            'totals' => [
                'cases' => DonationCase::published()->count(),
                'people' => (int) DonationCase::published()->sum('family_size'),
                'children' => (int) DonationCase::published()->sum('children'),
                'raised' => (float) DonationCase::published()->sum('raised_amount'),
            ],
        ]);
    }

    /** GET /portal/cases/{id} */
    public function show(string $id): JsonResponse
    {
        $case = DonationCase::published()->with('organisation:id,name')->findOrFail($id);

        return Api::ok($this->publicCase($case, true));
    }

    /**
     * POST /portal/pledges {caseId, amount, method?, contact?, anonymous?}
     *
     * Records an intent, not a payment. The payment gateway is a separate
     * step; until it exists the donation stays in `received`.
     */
    public function pledge(Request $request): JsonResponse
    {
        $data = $request->validate([
            'caseId' => ['required', 'string', 'exists:donation_cases,id'],
            'amount' => ['required', 'numeric', 'min:1', 'max:100000'],
            'method' => ['nullable', 'in:cash,inkind'],
            'contact' => ['nullable', 'string', 'max:120'],
            'anonymous' => ['nullable', 'boolean'],
        ]);

        $donation = DB::transaction(function () use ($data) {
            /** @var DonationCase $case */
            $case = DonationCase::published()->lockForUpdate()->findOrFail($data['caseId']);

            $amount = min((float) $data['amount'], $case->remaining());
            if ($amount < 1) {
                abort(422, 'الحالة مكتملة التمويل.');
            }

            $donation = Donation::create([
                'case_id' => $case->id,
                'amount' => $amount,
                'currency' => $case->currency,
                'method' => $data['method'] ?? 'cash',
                'anonymous' => (bool) ($data['anonymous'] ?? false),
                // Only a keyed hash is kept; the platform never stores the
                // donor's email or phone in clear text.
                'contact_hash' => isset($data['contact']) && $data['contact'] !== ''
                    ? hash_hmac('sha256', mb_strtolower(trim($data['contact'])), (string) config('app.key'))
                    : null,
                'status' => 'received',
            ]);

            $case->increment('raised_amount', $amount);
            if ($case->remaining() <= 0) {
                $case->update(['status' => 'funded']);
            }

            DonationEvent::create([
                'donation_id' => $donation->id,
                'stage' => 'received',
                'status' => 'done',
                'actor_type' => 'system',
                'note_ar' => 'تم تسجيل التعهّد وربطه بالحالة '.$case->id.'.',
                'note_en' => 'Pledge recorded and linked to case '.$case->id.'.',
                'occurred_at' => now(),
            ]);

            return $donation;
        });

        return Api::created([
            'code' => $donation->public_code,
            'amount' => $donation->amount,
            'currency' => $donation->currency,
            'status' => $donation->status,
        ]);
    }

    /**
     * GET /portal/tracking/{code}
     *
     * The code is the shared secret. A wrong code and a missing code answer
     * identically so the endpoint cannot be used to probe for valid codes.
     */
    public function track(string $code): JsonResponse
    {
        $donation = Donation::with(['case:id,headline_ar,headline_en,region_id', 'events'])
            ->where('public_code', Donation::normalizeCode($code))
            ->first();

        if (! $donation) {
            return Api::error('NOT_FOUND', 'لا يوجد تعهّد بهذا الرمز.', 404);
        }

        $events = $donation->events->keyBy('stage');
        $proof = $donation->events->firstWhere('stage', 'delivered')?->proof;

        return Api::ok([
            'code' => $donation->public_code,
            'case' => $donation->case ? [
                'id' => $donation->case->id,
                'headline' => ['ar' => $donation->case->headline_ar, 'en' => $donation->case->headline_en],
                'regionId' => $donation->case->region_id,
            ] : null,
            'amount' => $donation->amount,
            'currency' => $donation->currency,
            'createdAt' => $donation->created_at?->toIso8601String(),
            'stages' => collect(self::STAGES)->map(function (string $stage) use ($events) {
                $event = $events->get($stage);

                return [
                    'key' => $stage,
                    'status' => $event?->status ?? 'pending',
                    'at' => $event?->occurred_at?->toIso8601String(),
                    'by' => $event ? ['ar' => $event->actor_label_ar, 'en' => $event->actor_label_en] : null,
                    'note' => $event ? ['ar' => $event->note_ar, 'en' => $event->note_en] : null,
                ];
            })->values(),
            'proof' => $proof,
        ]);
    }

    /** Public shape of a case — never includes the household link or personal data. */
    private function publicCase(DonationCase $c, bool $full = false): array
    {
        $base = [
            'id' => $c->id,
            'region' => $c->region_id,
            'category' => $c->category,
            'alias' => $c->public_alias,
            'familySize' => $c->family_size,
            'children' => $c->children,
            'headline' => ['ar' => $c->headline_ar, 'en' => $c->headline_en],
            'summary' => ['ar' => $c->summary_ar, 'en' => $c->summary_en],
            'score' => $c->priority_score,
            'band' => PriorityService::band($c->priority_score),
            'target' => $c->target_amount,
            'raised' => $c->raised_amount,
            'progress' => $c->progress(),
            'daysLeft' => $c->closes_at ? max(0, (int) now()->diffInDays($c->closes_at, false)) : null,
            'deliveryMode' => $c->delivery_mode,
            'verifiedBy' => $c->organisation?->name,
            'lastVisitAt' => $c->last_visit_at?->toIso8601String(),
            'updatedAt' => $c->updated_at?->toIso8601String(),
        ];

        if (! $full) {
            return $base;
        }

        return $base + [
            'story' => ['ar' => $c->story_ar, 'en' => $c->story_en],
            'factors' => $c->factors ?? [],
            'needs' => $c->needs ?? [],
        ];
    }
}
