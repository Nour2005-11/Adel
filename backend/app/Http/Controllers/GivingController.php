<?php

namespace App\Http\Controllers;

use App\Models\Donation;
use App\Models\GivingCase;
use App\Support\Api;
use App\Support\ApiException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

/**
 * The donor's side of ADL — no account, no login, no household data.
 *
 * A donor browses verified cases, picks the one that speaks to them, pledges, and
 * keeps a tracking code that shows every step until the aid reaches the family.
 * Every number here is written by the partner organization that delivers.
 */
class GivingController extends Controller
{
    /** GET /public/cases — what a donor can choose from. */
    public function cases(Request $request): JsonResponse
    {
        $q = GivingCase::query()->publiclyVisible()->with(['region:id,name', 'organization:id,name']);

        if ($need = $request->query('need')) {
            $q->where('need_type_id', $need);
        }
        if ($region = $request->query('region')) {
            $q->where('region_id', $region);
        }
        if ($urgency = $request->query('urgency')) {
            $q->where('urgency', $urgency);
        }

        // The hardest situations first: this is the whole promise of the product.
        $rows = $q->orderByRaw("case urgency when 'critical' then 0 when 'high' then 1 else 2 end")
            ->orderBy('raised_amount')
            ->orderByDesc('published_at')
            ->limit(60)
            ->get();

        return Api::ok($rows->map(fn (GivingCase $c) => $this->card($c))->values());
    }

    /** GET /public/cases/{id} — the full story of one case. */
    public function show(string $id): JsonResponse
    {
        $case = GivingCase::query()->publiclyVisible()->with(['region:id,name', 'organization:id,name'])
            ->findOrFail($id);

        $donations = $case->donations()->whereIn('status', ['confirmed', 'dispatched', 'delivered'])->count();

        return Api::ok($this->card($case) + [
            'story' => $case->story,
            'householdSize' => $case->household_size,
            'verifiedAt' => $case->verified_at?->toIso8601String(),
            'verificationNote' => $case->verification_note,
            'donorsCount' => $donations,
            'deliveredAt' => $case->delivered_at?->toIso8601String(),
            'timeline' => $this->caseTimeline($case),
        ]);
    }

    /**
     * POST /public/donations — the donor commits.
     * Payment is out of scope for the demo build: the pledge is recorded and tracked,
     * and the channel field marks how it is expected to arrive.
     */
    public function donate(Request $request): JsonResponse
    {
        $data = $request->validate([
            'caseId' => 'required|string|max:40',
            'amount' => 'required|numeric|min:1|max:5000',
            'donorName' => 'nullable|string|max:80',
            'donorEmail' => 'nullable|email|max:120',
            'channel' => 'nullable|in:card,bank_transfer,wallet,cash,demo',
        ]);

        $donation = DB::transaction(function () use ($data) {
            /** @var GivingCase $case */
            $case = GivingCase::query()->lockForUpdate()->findOrFail($data['caseId']);

            if ($case->status !== 'open' || $case->published_at === null) {
                throw new ApiException('CASE_CLOSED', 'هذه الحالة اكتمل تمويلها أو أُغلقت. اختر حالة أخرى.', 409);
            }

            $amount = round((float) $data['amount'], 2);
            $remaining = max(0, $case->goal_amount - $case->raised_amount);
            if ($remaining <= 0) {
                throw new ApiException('CASE_CLOSED', 'هذه الحالة اكتمل تمويلها. اختر حالة أخرى.', 409);
            }
            if ($amount > $remaining + 0.01) {
                throw new ApiException('AMOUNT_ABOVE_REMAINING',
                    'المبلغ أكبر من المتبقي لهذه الحالة ('.$this->money($remaining).'). يمكنك التبرع بالمتبقي فقط.', 422);
            }

            $donation = Donation::create([
                'case_id' => $case->id,
                'amount' => $amount,
                'currency' => $case->currency,
                'donor_name' => isset($data['donorName']) ? trim($data['donorName']) ?: null : null,
                'donor_email' => $data['donorEmail'] ?? null,
                'tracking_code' => $this->newTrackingCode(),
                'status' => 'pledged',
                'channel' => $data['channel'] ?? 'demo',
            ]);

            $case->raised_amount = round($case->raised_amount + $amount, 2);
            if ($case->raised_amount >= $case->goal_amount) {
                $case->status = 'funded';
            }
            $case->save();

            $donation->advance('pledged', 'تم تسجيل تبرعك', 'رقم التتبع '.$donation->tracking_code.' — احتفظ به لمتابعة رحلة التبرع.');
            $donation->advance('confirmed', 'تم تأكيد التبرع', 'استلمت المؤسسة الشريكة التبرع وسجّلته في حساب الحالة.');

            return $donation;
        });

        return Api::created([
            'trackingCode' => $donation->tracking_code,
            'amount' => $donation->amount,
            'currency' => $donation->currency,
            'caseId' => $donation->case_id,
            'status' => $donation->status,
            'trackUrl' => '/track/'.$donation->tracking_code,
        ]);
    }

    /** GET /public/donations/{code} — the journey, for the donor who kept the code. */
    public function track(string $code): JsonResponse
    {
        $donation = Donation::query()->with('case.region:id,name')->where('tracking_code', strtoupper($code))->first();

        if (! $donation) {
            throw new ApiException('TRACKING_NOT_FOUND', 'لم نجد تبرعاً بهذا الرقم. تحقق من الرقم وحاول مرة أخرى.', 404);
        }

        return Api::ok([
            'trackingCode' => $donation->tracking_code,
            'amount' => $donation->amount,
            'currency' => $donation->currency,
            'status' => $donation->status,
            'donorName' => $donation->donor_name,
            'createdAt' => $donation->created_at?->toIso8601String(),
            'case' => $donation->case ? [
                'id' => $donation->case->id,
                'title' => $donation->case->title,
                'regionName' => $donation->case->region?->name,
                'status' => $donation->case->status,
            ] : null,
            'steps' => $donation->events->map(fn ($e) => [
                'status' => $e->status,
                'title' => $e->title,
                'note' => $e->note,
                'at' => $e->occurred_at?->toIso8601String(),
            ])->values(),
        ]);
    }

    /**
     * POST /cases/{id}/deliver — the partner organization confirms delivery.
     * Every donation on the case moves one step forward and gets the proof note,
     * so the donor's tracker shows "delivered" with the same wording the partner wrote.
     */
    public function deliver(Request $request, string $id): JsonResponse
    {
        $data = $request->validate(['note' => 'required|string|min:10|max:400']);
        $user = $request->user();

        $case = GivingCase::findOrFail($id);
        if ($user->role !== 'sys_admin' && $case->org_id !== $user->org_id) {
            throw new ApiException('FORBIDDEN', 'هذه الحالة تتبع مؤسسة أخرى.', 403);
        }
        if ($case->status === 'delivered') {
            throw new ApiException('ALREADY_DELIVERED', 'هذه الحالة مسجّلة كمسلَّمة مسبقاً.', 409);
        }

        $count = DB::transaction(function () use ($case, $data, $user) {
            $case->forceFill(['status' => 'delivered', 'delivered_at' => now()])->save();

            $moved = 0;
            foreach ($case->donations()->whereIn('status', ['pledged', 'confirmed', 'dispatched'])->get() as $donation) {
                $donation->advance('delivered', 'وصلت المساعدة إلى الأسرة', $data['note'], $user->name);
                $moved++;
            }

            return $moved;
        });

        return Api::ok(['id' => $case->id, 'status' => $case->status, 'donationsUpdated' => $count]);
    }

    /* --------------------------------- Helpers -------------------------------- */

    private function card(GivingCase $c): array
    {
        $pct = $c->progressPercent();

        return [
            'id' => $c->id,
            'title' => $c->title,
            'summary' => $c->summary,
            'regionId' => $c->region_id,
            'regionName' => $c->region?->name,
            'needType' => $c->need_type_id,
            'householdSize' => $c->household_size,
            'goalAmount' => $c->goal_amount,
            'raisedAmount' => $c->raised_amount,
            'remaining' => max(0, round($c->goal_amount - $c->raised_amount, 2)),
            'currency' => $c->currency,
            'progress' => $pct,
            'urgency' => $c->urgency,
            'status' => $c->status,
            'orgName' => $c->organization?->name,
            'publishedAt' => $c->published_at?->toIso8601String(),
        ];
    }

    /** The case-level milestones, so a donor sees where the whole case stands. */
    private function caseTimeline(GivingCase $c): array
    {
        $steps = [
            ['status' => 'verified', 'title' => 'تحقق المؤسسة الشريكة من الحاجة', 'at' => $c->verified_at?->toIso8601String()],
            ['status' => 'published', 'title' => 'نُشرت الحالة أمام المتبرعين', 'at' => $c->published_at?->toIso8601String()],
        ];
        if ($c->status === 'funded') {
            $steps[] = ['status' => 'funded', 'title' => 'اكتمل تمويل الحالة — جارٍ تجهيز المساعدة', 'at' => null];
        }
        if ($c->delivered_at) {
            $steps[] = ['status' => 'delivered', 'title' => 'وصلت المساعدة إلى الأسرة', 'at' => $c->delivered_at?->toIso8601String()];
        }

        return array_values(array_filter($steps, fn ($s) => $s['at'] !== null || $s['status'] === 'funded'));
    }

    private function newTrackingCode(): string
    {
        $alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // no 0/O/1/I: codes get read over the phone
        do {
            $code = 'ADL-'.implode('', array_map(fn () => $alphabet[random_int(0, strlen($alphabet) - 1)], range(1, 6)));
        } while (Donation::where('tracking_code', $code)->exists());

        return $code;
    }

    private function money(float $v): string
    {
        return number_format($v, 2).' دولار';
    }
}
