<?php

namespace Database\Seeders;

use App\Models\Donation;
use App\Models\GivingCase;
use Illuminate\Database\Seeder;

/**
 * Demo cases for the donor side. All fictional, written at neighbourhood level and
 * deliberately free of names, IDs, phone numbers or exact addresses — a public case
 * must never identify a family.
 *
 * Two fixed tracking codes are seeded so the journey can be demonstrated live:
 *   ADL-DEMO23 — in transit, ADL-DEMO45 — delivered.
 */
class GivingCaseSeeder extends Seeder
{
    public function run(): void
    {
        $cases = [
            [
                'title' => 'شتاء بلا خيام في بيت لاهيا',
                'summary' => 'أسرة من ستة أفراد تعيش في خيمة ممزقة منذ أكثر من عام.',
                'story' => "الخيمة التي تأوي هذه الأسرة لم تعد تحمي من شيء. الماء يدخل من السقف في كل مطر، والأطفال ينامون على أرضية رطبة.\n\nالأسرة لا تطلب شيئاً مستحيلاً: خيمة سليمة، وأربع بطانيات، ومدفأة صغيرة تكفي ليبيت الأطفال دافئين هذا الشتاء. المؤسسة الشريكة تحققت من الحالة وستشتري المستلزمات من السوق المحلي وتسلمها بيد موظفها الميداني.",
                'region_id' => 'beitlahia', 'need_type_id' => 'shelter', 'household_size' => 6,
                'goal_amount' => 480, 'raised_amount' => 210, 'urgency' => 'critical', 'org_id' => 'org-unrwa',
            ],
            [
                'title' => 'مياه شرب نظيفة لأسر دير البلح',
                'summary' => 'ثلاث عائلات تشرب من مصدر غير آمن، وأطفالها يمرضون كل أسبوع.',
                'story' => "في دير البلح، لا تكفي المياه المتاحة للشرب الآمن. الأطفال أصيبوا بنزلات معوية متكررة هذا الشهر.\n\nتبرعك يغطي مياه شرب نظيفة لثلاث عائلات لمدة شهرين، مع خزان صغير لكل عائلة يُعبأ أسبوعياً. المؤسسة الشريكة تراقب الجودة وتوثق كل تسليم.",
                'region_id' => 'deirbalah', 'need_type_id' => 'water', 'household_size' => 11,
                'goal_amount' => 180, 'raised_amount' => 95, 'urgency' => 'high', 'org_id' => 'org-parc',
            ],
            [
                'title' => 'سلال غذائية لأسر وصلت حديثاً إلى رفح',
                'summary' => 'عائلات نزحت قبل أسبوعين، ولم تحصل على أي مساعدة بعد.',
                'story' => "وصلت هذه العائلات إلى رفح وليس معها سوى ملابسها. لا يوجد طعام في المأوى، ولا مورد ثابت.\n\nالسلة الواحدة تكفي عائلة لأسبوعين: دقيق، أرز، عدس، زيت، معلبات، وسكر. الشريك المحلي يوزعها بأسماء مستعارة لتقليل الانتظار، ويبلغك بالوصول عبر رقم التتبع.",
                'region_id' => 'rafah', 'need_type_id' => 'food', 'household_size' => 14,
                'goal_amount' => 260, 'raised_amount' => 260, 'urgency' => 'critical', 'org_id' => 'org-prcs',
                'status' => 'funded',
            ],
            [
                'title' => 'دواء شهري لطفل يعاني من الربو',
                'summary' => 'البخاخة تنتهي كل شهر، وأحياناً لا يجدها الأهل.',
                'story' => "طفل في السابعة يحتاج بخاخة ربو شهرياً. في الشهر الماضي لم تتوفر، وقضى ليلتين في المستشفى.\n\nتبرعك يغطي الدواء لثلاثة أشهر. الشريك الصحي يسلّمه لولي الأمر في المركز، ويؤكد الاستلام بملاحظة موثّقة تظهر في متابعة تبرعك.",
                'region_id' => 'gaza', 'need_type_id' => 'medical', 'household_size' => 5,
                'goal_amount' => 95, 'raised_amount' => 40, 'urgency' => 'critical', 'org_id' => 'org-prcs',
            ],
            [
                'title' => 'طحين لخمس عائلات في خان يونس',
                'summary' => 'المخبز المحلي يعمل ثلاثة أيام في الأسبوع فقط.',
                'story' => "في خان يونس، أصبح الطحين أندر من الخبز نفسه. خمس عائلات تتقاسم رغيفاً واحداً في بعض الأيام.\n\nتبرعك يغطي كيس طحين لكل عائلة يكفيها ثلاثة أسابيع، يُسلّم من المخبز مباشرة بدفعة واحدة موثّقة.",
                'region_id' => 'khanyounis', 'need_type_id' => 'flour', 'household_size' => 22,
                'goal_amount' => 340, 'raised_amount' => 130, 'urgency' => 'high', 'org_id' => 'org-unrwa',
            ],
            [
                'title' => 'حزم نظافة للأمهات الجدد في جباليا',
                'summary' => 'أمهات وضعن مواليد في ظروف لا تتوفر فيها الأساسيات.',
                'story' => "لا تتوفر حفاضات ولا صابون في المخيم، والأمهات يستخدمن القماش القديم.\n\nالحزمة الواحدة تكفي مولوداً شهراً كاملاً: حفاضات، صابون، مناشف، وكريم وقاية. الشريك المحلي يوزعها في نقطة صحية ويعلم الأمهات العناية الأساسية.",
                'region_id' => 'jabalia', 'need_type_id' => 'hygiene', 'household_size' => 8,
                'goal_amount' => 120, 'raised_amount' => 75, 'urgency' => 'high', 'org_id' => 'org-wfp',
            ],
            [
                'title' => 'مساعدة نقدية لأرملة تعيل أربعة أطفال',
                'summary' => 'لا مصدر دخل ثابت، والإيجار يتأخر كل شهر.',
                'story' => "فقدت الأسرة معيلها قبل سنة. الأم تعمل خياطة من المنزل، لكن الدخل لا يكفي الإيجار والطعام معاً.\n\nتبرعك يغطي ثلاثة أشهر من الإيجار حتى تستقر ورشة الخياطة الصغيرة التي بدأت بتجهيزها. يُحوَّل المبلغ نقداً عبر شريك محلي، ويُوثَّق كل صرف.",
                'region_id' => 'gaza', 'need_type_id' => 'cash', 'household_size' => 5,
                'goal_amount' => 300, 'raised_amount' => 60, 'urgency' => 'high', 'org_id' => 'org-prcs',
            ],
            [
                'title' => 'إعادة تأهيل غرفة لعائلة عادت إلى غزة',
                'summary' => 'الجدران متهالكة والكهرباء مقطوعة منذ أشهر.',
                'story' => "عادت العائلة إلى بيتها، لكن غرفة الأطفال بلا نوافذ ولا كهرباء. الأولاد يدرسون على الأرض بضوء الهاتف.\n\nتبرعك يغطي الزجاج، الأسلاك، مصباحين، وطاولة دراسة واحدة. العمل ينفذه متعهد محلي، والصورة والفاتورة تُحفظ كإثبات قبل التسليم.",
                'region_id' => 'gaza', 'need_type_id' => 'shelter', 'household_size' => 7,
                'goal_amount' => 650, 'raised_amount' => 240, 'urgency' => 'medium', 'org_id' => 'org-prcs',
            ],
        ];

        foreach ($cases as $i => $row) {
            $published = now()->subDays(20 - $i * 2);
            GivingCase::updateOrCreate(['title' => $row['title']], $row + [
                'currency' => 'USD',
                'status' => $row['status'] ?? 'open',
                'verified_at' => $published->copy()->subDays(2),
                'verification_note' => 'زيارة ميدانية موثّقة من فريق المؤسسة الشريكة.',
                'published_at' => $published,
            ]);
        }

        $this->demoDonation('ADL-DEMO23', 'شتاء بلا خيام في بيت لاهيا', 50, ['pledged', 'confirmed', 'dispatched']);
        $this->demoDonation('ADL-DEMO45', 'سلال غذائية لأسر وصلت حديثاً إلى رفح', 25, ['pledged', 'confirmed', 'delivered']);
    }

    /** A pledge whose tracker already shows a journey, so the demo has something to open. */
    private function demoDonation(string $code, string $caseTitle, float $amount, array $steps): void
    {
        $case = GivingCase::where('title', $caseTitle)->first();
        if (! $case || Donation::where('tracking_code', $code)->exists()) {
            return;
        }

        $labels = [
            'pledged' => ['تم تسجيل تبرعك', 'رقم التتبع '.$code.' — احتفظ به لمتابعة رحلة التبرع.'],
            'confirmed' => ['تم تأكيد التبرع', 'استلمت المؤسسة الشريكة التبرع وسجّلته في حساب الحالة.'],
            'dispatched' => ['التبرع في الطريق', 'جهّزت المؤسسة المساعدة وهي الآن مع فريق التوزيع.'],
            'delivered' => ['وصلت المساعدة إلى الأسرة', 'سلّم الفريق الميداني المساعدة، والتقرير محفوظ لدى المؤسسة الشريكة.'],
        ];

        $donation = Donation::create([
            'case_id' => $case->id, 'amount' => $amount, 'currency' => 'USD',
            'donor_name' => 'متبرع تجريبي', 'tracking_code' => $code, 'status' => 'pledged', 'channel' => 'demo',
        ]);

        foreach ($steps as $i => $status) {
            $event = $donation->events()->create([
                'status' => $status, 'title' => $labels[$status][0], 'note' => $labels[$status][1],
                'actor' => 'فريق المؤسسة الشريكة', 'occurred_at' => now()->subDays(6 - $i * 2),
            ]);
            $donation->forceFill(['status' => $status])->save();
        }
    }
}
