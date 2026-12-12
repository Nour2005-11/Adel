<?php

namespace Database\Seeders;

use App\Models\Donation;
use App\Models\DonationCase;
use App\Models\DonationEvent;
use App\Models\Organization;
use App\Models\Region;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

/**
 * Demo content for presenting the donor portal to partner organisations.
 *
 * The eight published cases, the partner offices and the two demo tracking
 * codes are the same records the offline demo ships with, so the page looks
 * identical whether it reads the API or its local fallback.
 *
 * Safe to re-run: it upserts by explicit id and never duplicates rows.
 */
class PortalDemoSeeder extends Seeder
{
    private const REGIONS = [
        'gaza' => ['غزة', 'Gaza City'],
        'jabalia' => ['جباليا', 'Jabalia'],
        'khanyounis' => ['خان يونس', 'Khan Younis'],
        'rafah' => ['رفح', 'Rafah'],
        'deirbalah' => ['دير البلح', 'Deir al-Balah'],
        'beitlahia' => ['بيت لاهيا', 'Beit Lahia'],
    ];

    private const ORGS = [
        'org-prcs' => ['الهلال الأحمر الفلسطيني', 'Palestine Red Crescent'],
        'org-wfp' => ['برنامج الأغذية العالمي', 'World Food Programme'],
        'org-parc' => ['جمعية الإغاثة الزراعية', 'Agricultural Relief'],
        'org-taaruf' => ['مؤسسة التعاون', 'Taawon'],
    ];

    private const CASES = [
        [
            'id' => 'ADL-C-2481',
            'region_id' => 'gaza',
            'category' => 'food',
            'public_alias' => 'أم محمد',
            'family_size' => 7,
            'children' => 4,
            'headline_ar' => 'سبعة أفراد بلا مطبخ منذ آب',
            'headline_en' => 'Seven people without a kitchen since August',
            'summary_ar' => 'أسرة نازحة في خيمة بغزة، الأم ترعى أربعة أطفال أصغرهم رضيع. آخر سلة غذائية وصلتها قبل 41 يوماً.',
            'summary_en' => 'A displaced family in a Gaza tent: a mother raising four children, the youngest an infant. Their last food basket arrived 41 days ago.',
            'story_ar' => 'تركت أم محمد بيتها في الشجاعية مع أطفالها الأربعة، وتحمل اليوم وحدها مسؤولية سبعة أفراد بينهم والدتها المسنّة. تقول إن أطفالها صاروا يأكلون وجبة واحدة في اليوم، وأنها تبيع ما تبقّى من ذهبها لشراء الحليب للرضيع. لا دخل ثابت للأسرة، وتعتمد على ما يصلها من مساعدات. زارتها جمعية شريكة ميدانياً قبل أسبوع، وثبّتت حاجتها إلى دعم غذائي شهري لثلاثة أشهر، مع حليب أطفال.',
            'story_en' => 'Umm Mohammed left her home in Shujaiya with her four children and now carries alone the responsibility of seven people, including her elderly mother. She says the children have gone down to one meal a day, and that she has been selling the last of her gold to buy infant formula. The family has no steady income and lives on what aid reaches them. A partner organisation visited them in the field a week ago and confirmed a need for monthly food support for three months, plus infant formula.',
            'factors' => [['ar' => 'نزوح كامل وبلا مطبخ خاص', 'en' => 'Fully displaced, no private kitchen'], ['ar' => 'رضيع يحتاج حليباً مدعماً', 'en' => 'Infant needs fortified formula'], ['ar' => '41 يوماً منذ آخر مساعدة', 'en' => '41 days since last aid'], ['ar' => 'لا دخل ثابت للأسرة', 'en' => 'No stable household income']],
            'needs' => [['item' => ['ar' => 'سلة غذائية شهرية', 'en' => 'Monthly food basket'], 'qty' => 3, 'unit' => 260], ['item' => ['ar' => 'حليب أطفال (400غ)', 'en' => 'Infant formula (400g)'], 'qty' => 12, 'unit' => 38], ['item' => ['ar' => 'بطاريات لمصباح الطوارئ', 'en' => 'Emergency lamp batteries'], 'qty' => 4, 'unit' => 12]],
            'priority_score' => 93,
            'verified_by' => 'org-prcs',
            'verified_at' => '2026-12-04',
            'last_visit_days' => 8,
            'target_amount' => 1284,
            'raised_amount' => 812,
            'currency' => 'ILS',
            'delivery_mode' => 'مساعدات عينية تُسلّم للأسرة',
            'closes_in_days' => 9,
            'status' => 'published',
            'published_days_ago' => 8,
        ],
        [
            'id' => 'ADL-C-2477',
            'region_id' => 'khanyounis',
            'category' => 'medical',
            'public_alias' => 'أبو يوسف',
            'family_size' => 6,
            'children' => 3,
            'headline_ar' => 'ابنة تحتاج علاجاً بعد كسر مضاعف',
            'headline_en' => 'Daughter needs treatment after a compound fracture',
            'summary_ar' => 'سُدِّدت آخر دفعتين في مستشفى ميداني على حساب العائلة. الدفعة الثالثة مؤجلة منذ ثلاثة أسابيع.',
            'summary_en' => 'The last two instalments at a field hospital were paid out of pocket. The third is overdue by three weeks.',
            'story_ar' => 'أصيبت سلمى، 12 عاماً، بكسر مضاعف في ساقها خلال انهيار جزء من الجدار المجاور لبيت الأسرة. العملية الأولى نجحت، لكن المتابعة الأسبوعية والجبس الطبي يتطلبان دفعاً لا تستطيع الأسرة تحمّله بعد أن توقّف عمل الأب في ورشة نجارة. يتابع الملف منسّق طبي في مؤسسة شريكة، وقد حدّد قيمة الدفعة المتبقية بدقة عبر فاتورة المستشفى الميداني.',
            'story_en' => 'Salma, 12, suffered a compound fracture of her leg when part of the wall next to the family home collapsed. The first operation succeeded, but weekly follow-up and the medical cast require payments the family cannot carry since the father\'s carpentry work stopped. A medical coordinator at a partner organisation is following the file and has costed the remaining instalment precisely from the field hospital\'s invoice.',
            'factors' => [['ar' => 'طفلة تحتاج علاجاً متابعاً', 'en' => 'Child requires continuing treatment'], ['ar' => 'الأب بلا عمل منذ تشرين الأول', 'en' => 'Father out of work since October'], ['ar' => 'دين طبي حالي 1,100 ₪', 'en' => 'Current medical debt ₪1,100']],
            'needs' => [['item' => ['ar' => 'الدفعة الثالثة للمستشفى', 'en' => 'Third hospital instalment'], 'qty' => 1, 'unit' => 1350], ['item' => ['ar' => 'جبس طبي وتغيير شهري', 'en' => 'Medical cast, monthly change'], 'qty' => 3, 'unit' => 95], ['item' => ['ar' => 'مواصلات للمتابعة (6 زيارات)', 'en' => 'Transport for follow-up (6 visits)'], 'qty' => 6, 'unit' => 25]],
            'priority_score' => 88,
            'verified_by' => 'org-prcs',
            'verified_at' => '2026-12-02',
            'last_visit_days' => 6,
            'target_amount' => 1785,
            'raised_amount' => 1040,
            'currency' => 'ILS',
            'delivery_mode' => 'دفع مباشر للمستشفى، لا نقد للأسرة',
            'closes_in_days' => 6,
            'status' => 'published',
            'published_days_ago' => 10,
        ],
        [
            'id' => 'ADL-C-2470',
            'region_id' => 'deirbalah',
            'category' => 'shelter',
            'public_alias' => 'أسرة في دير البلح',
            'family_size' => 9,
            'children' => 5,
            'headline_ar' => 'خيمة ممزقة مع دخول الشتاء',
            'headline_en' => 'A torn tent as winter arrives',
            'summary_ar' => 'القماش مثقوب من ثلاثة جهات، والأطفال ينامون على الأرض مباشرة. المطلوب: طقم إيواء شتوي واحد.',
            'summary_en' => 'The canvas is torn in three places and the children sleep directly on the ground. Needed: one winter shelter kit.',
            'story_ar' => 'تسعة أفراد في خيمة واحدة قرب دير البلح، بينهم طفلان تحت الخامسة. بعد العاصفة الأخيرة، أصبحت أرضية الخيمة رطبة، وتكرّرت إصابات الجهاز التنفسي عند الأطفال. طلبت الأسرة أرضية عازلة وبطانيات وأغطية بدلاً من النقود، والمؤسسة الشريكة تفضّل التسليم العيني لضمان وصوله في مكانه الصحيح.',
            'story_en' => 'Nine people in one tent near Deir al-Balah, including two children under five. After the last storm the floor of the tent stayed damp and the children\'s respiratory infections keep returning. The family asked for an insulating floor, blankets and covers rather than cash, and the partner organisation prefers an in-kind delivery so it lands where it is needed.',
            'factors' => [['ar' => 'أطفال تحت الخامسة في خيمة', 'en' => 'Children under five in a tent'], ['ar' => 'أرضية رطبة بعد العاصفة', 'en' => 'Damp floor after the storm'], ['ar' => 'مرض تنفسي متكرر', 'en' => 'Recurring respiratory illness']],
            'needs' => [['item' => ['ar' => 'طقم إيواء شتوي', 'en' => 'Winter shelter kit'], 'qty' => 1, 'unit' => 1450], ['item' => ['ar' => 'أرضية عازلة (6×4م)', 'en' => 'Insulating floor (6×4m)'], 'qty' => 1, 'unit' => 420], ['item' => ['ar' => 'بطانيات شتوية', 'en' => 'Winter blankets'], 'qty' => 6, 'unit' => 55]],
            'priority_score' => 90,
            'verified_by' => 'org-wfp',
            'verified_at' => '2026-12-05',
            'last_visit_days' => 5,
            'target_amount' => 2200,
            'raised_amount' => 1465,
            'currency' => 'ILS',
            'delivery_mode' => 'تسليم عيني عبر مؤسسة شريكة',
            'closes_in_days' => 12,
            'status' => 'published',
            'published_days_ago' => 7,
        ],
        [
            'id' => 'ADL-C-2463',
            'region_id' => 'jabalia',
            'category' => 'water',
            'public_alias' => 'أم أحمد',
            'family_size' => 5,
            'children' => 3,
            'headline_ar' => 'مياه ملوّثة تُباع من صهريج',
            'headline_en' => 'Contaminated water bought from a tanker',
            'summary_ar' => 'تشتري الأسرة 20 لتراً يومياً بسعر مضاعف. المطلوب: فلتر منزلي وخزان آمن لثلاثة أشهر.',
            'summary_en' => 'The family buys 20 litres a day at double the price. Needed: a household filter and a safe tank.',
            'story_ar' => 'تحصل الأسرة على مياهها من صهريج خاص مكلف، وغالباً لا تكون صالحة للشرب، ما أدى إلى إصابات معوية متكررة عند الأطفال الثلاثة. اختبر فريق ميداني عيّنة وأوصى بفلتر منزلي وخزان بلاستيكي مغلق بدل الشراء اليومي، وهو أرخص على المدى المتوسط وأأمن للأطفال.',
            'story_en' => 'The family buys its water from an expensive private tanker, often not fit for drinking, which has led to repeated intestinal infections in the three children. A field team tested a sample and recommended a household filter and a sealed plastic tank instead of daily buying, which is cheaper over time and safer for the children.',
            'factors' => [['ar' => 'ثلاثة إصابات معوية هذا الشهر', 'en' => 'Three intestinal infections this month'], ['ar' => 'سعر المياه مضاعف', 'en' => 'Water at double price'], ['ar' => 'لا يوجد خزان آمن', 'en' => 'No safe storage tank']],
            'needs' => [['item' => ['ar' => 'فلتر مياه منزلي', 'en' => 'Household water filter'], 'qty' => 1, 'unit' => 390], ['item' => ['ar' => 'خزان بلاستيكي مغلق 500 لتر', 'en' => 'Sealed 500L tank'], 'qty' => 1, 'unit' => 460], ['item' => ['ar' => 'أكياس مياه مأمونة (شهر)', 'en' => 'Safe water sachets (one month)'], 'qty' => 2, 'unit' => 120]],
            'priority_score' => 84,
            'verified_by' => 'org-parc',
            'verified_at' => '2026-12-01',
            'last_visit_days' => 11,
            'target_amount' => 1090,
            'raised_amount' => 420,
            'currency' => 'ILS',
            'delivery_mode' => 'تركيب الفلتر بيد فني من المؤسسة',
            'closes_in_days' => 18,
            'status' => 'published',
            'published_days_ago' => 11,
        ],
        [
            'id' => 'ADL-C-2455',
            'region_id' => 'rafah',
            'category' => 'education',
            'public_alias' => 'أم ليان',
            'family_size' => 8,
            'children' => 5,
            'headline_ar' => 'خمسة أطفال خرجوا من المدرسة قبل عام',
            'headline_en' => 'Five children out of school for a year',
            'summary_ar' => 'لا مقاعد ولا حقيبة ولا دفتر في خيمة مكتظّة. المطلوب: عودة ثلاثة أطفال إلى صفوف تعليم بديل.',
            'summary_en' => 'No desks, no bag, no notebook in an overcrowded tent. Needed: three children back in alternative classes.',
            'story_ar' => 'توقّف تعليم خمسة أطفال من أسرة نازحة في رفح قبل عام. الأم تجيد القراءة وتساعدهم في المنزل حين تتوفر الورقة. تقترح المؤسسة الشريكة تسجيل ثلاثة منهم في صفوف تعليم بديل وتأمين حقائب وكتب وزي مدرسي، مع متابعة شهرية للتسرب. الجدّة الكبرى ترعى طفلين آخرين لا يستطيعان الالتحاق الآن.',
            'story_en' => 'Five children of a displaced family in Rafah have been out of school for a year. The mother can read and helps them at home when paper is available. The partner organisation proposes enrolling three of them in alternative classes with bags, books and uniforms, plus monthly follow-up on attendance. The grandmother looks after two others who cannot attend yet.',
            'factors' => [['ar' => 'خمسة أطفال خارج التعليم', 'en' => 'Five children out of school'], ['ar' => 'أسرة ترأسها امرأة', 'en' => 'Female-headed household'], ['ar' => 'لا مواد دراسية إطلاقاً', 'en' => 'No learning materials at all']],
            'needs' => [['item' => ['ar' => 'رسوم فصل تعليم بديل لطفل', 'en' => 'Alternative class fee per child'], 'qty' => 3, 'unit' => 240], ['item' => ['ar' => 'حقيبة وقرطاسية', 'en' => 'School bag and stationery'], 'qty' => 3, 'unit' => 85], ['item' => ['ar' => 'زي مدرسي', 'en' => 'School uniform'], 'qty' => 3, 'unit' => 70]],
            'priority_score' => 78,
            'verified_by' => 'org-taaruf',
            'verified_at' => '2026-11-29',
            'last_visit_days' => 13,
            'target_amount' => 1185,
            'raised_amount' => 705,
            'currency' => 'ILS',
            'delivery_mode' => 'تسجيل مباشر مع المؤسسة التعليمية الشريكة',
            'closes_in_days' => 21,
            'status' => 'published',
            'published_days_ago' => 13,
        ],
        [
            'id' => 'ADL-C-2449',
            'region_id' => 'beitlahia',
            'category' => 'medical',
            'public_alias' => 'أبو رامي',
            'family_size' => 4,
            'children' => 2,
            'headline_ar' => 'أب يحتاج جهاز تنفس مساعد ليلي',
            'headline_en' => 'Father needs nightly breathing support',
            'summary_ar' => 'جهاز CPAP يُستهلك سريعاً بسبب انقطاع الكهرباء المتكرر. المطلوب: جهاز مع بطارية احتياطية.',
            'summary_en' => 'The CPAP device degrades quickly with frequent power cuts. Needed: a device with a backup battery.',
            'story_ar' => 'يعاني أبو رامي من انقطاع النفس النومي الحاد، ووصف له الطبيب جهاز ضغط إيجابي مستمر. الجهاز المستعار من قريب بدأ يتعطل مع انقطاع الكهرباء المتكرر، ويخشى الفريق الطبي أن يتوقف علاجه. تكلفة الجهاز مع بطارية شمسية صغيرة محدّدة بعرض سعر من مورد محلي.',
            'story_en' => 'Abu Rami suffers from severe sleep apnoea and has been prescribed a continuous positive airway pressure device. The borrowed unit is failing with repeated power cuts and the medical team fears his treatment will stop. The cost of a device with a small solar battery is fixed by a local supplier\'s quote.',
            'factors' => [['ar' => 'حالة طبية مزمنة موثّقة بتقرير', 'en' => 'Chronic condition documented by report'], ['ar' => 'الجهاز المستعار على وشك التعطل', 'en' => 'Borrowed device close to failure'], ['ar' => 'انقطاع كهرباء يومي', 'en' => 'Daily power cuts']],
            'needs' => [['item' => ['ar' => 'جهاز CPAP', 'en' => 'CPAP device'], 'qty' => 1, 'unit' => 2100], ['item' => ['ar' => 'بطارية احتياطية ولوح شمسي صغير', 'en' => 'Backup battery and small solar panel'], 'qty' => 1, 'unit' => 780], ['item' => ['ar' => 'كمامة وأنبوب (3 أشهر)', 'en' => 'Mask and tubing (3 months)'], 'qty' => 3, 'unit' => 90]],
            'priority_score' => 82,
            'verified_by' => 'org-prcs',
            'verified_at' => '2026-11-30',
            'last_visit_days' => 12,
            'target_amount' => 3150,
            'raised_amount' => 1980,
            'currency' => 'ILS',
            'delivery_mode' => 'تسليم الجهاز عبر فريق طبي مع تدريب على الاستخدام',
            'closes_in_days' => 15,
            'status' => 'published',
            'published_days_ago' => 12,
        ],
        [
            'id' => 'ADL-C-2440',
            'region_id' => 'gaza',
            'category' => 'winter',
            'public_alias' => 'أسرة في حي الزيتون',
            'family_size' => 6,
            'children' => 4,
            'headline_ar' => 'لا مدفأة ولا ملابس شتوية',
            'headline_en' => 'No heater, no winter clothes',
            'summary_ar' => 'أربعة أطفال ينامون بملابسهم لأن البطانيات ابتلّت. المطلوب: ملابس شتوية ومدفأة آمنة.',
            'summary_en' => 'Four children sleep in their clothes because the blankets got wet. Needed: winter clothes and a safe heater.',
            'story_ar' => 'في غرفة واحدة بلا نوافذ، تعيش أسرة من ستة أفراد. تسرّبت مياه الأمطار إلى البطانيات قبل أسبوعين، ولم تجفّ بعد. طلبت الأم ملابس شتوية بمقاسات محدّدة ومدفأة كهربائية صغيرة آمنة للأطفال، وأكدت الزائرة الميدانية أن الغرفة بحاجة إلى عزل بسيط للنافذة المكسورة أيضاً.',
            'story_en' => 'In a single room with no windows, a family of six lives. Rainwater soaked the blankets two weeks ago and they have not dried. The mother asked for winter clothes in specific sizes and a small, safe electric heater for the children, and the field visitor confirmed the room also needs basic insulation over a broken window.',
            'factors' => [['ar' => 'بطانيات مبتلّة منذ أسبوعين', 'en' => 'Blankets wet for two weeks'], ['ar' => 'نافذة مكسورة بلا عزل', 'en' => 'Broken window, no insulation'], ['ar' => 'أطفال تحت العاشرة', 'en' => 'Children under ten']],
            'needs' => [['item' => ['ar' => 'طقم ملابس شتوية لطفل', 'en' => 'Winter clothing set per child'], 'qty' => 4, 'unit' => 140], ['item' => ['ar' => 'بطانيات شتوية', 'en' => 'Winter blankets'], 'qty' => 4, 'unit' => 55], ['item' => ['ar' => 'مدفأة كهربائية آمنة', 'en' => 'Safe electric heater'], 'qty' => 1, 'unit' => 310], ['item' => ['ar' => 'عزل نافذة', 'en' => 'Window insulation'], 'qty' => 1, 'unit' => 90]],
            'priority_score' => 76,
            'verified_by' => 'org-wfp',
            'verified_at' => '2026-11-27',
            'last_visit_days' => 15,
            'target_amount' => 1180,
            'raised_amount' => 655,
            'currency' => 'ILS',
            'delivery_mode' => 'تسليم عيني في مركز توزيع قريب',
            'closes_in_days' => 24,
            'status' => 'published',
            'published_days_ago' => 15,
        ],
        [
            'id' => 'ADL-C-2432',
            'region_id' => 'khanyounis',
            'category' => 'food',
            'public_alias' => 'أم سارة',
            'family_size' => 3,
            'children' => 1,
            'headline_ar' => 'أرملة شابة مع طفلة رضيعة',
            'headline_en' => 'A young widow with a baby daughter',
            'summary_ar' => 'تعيش على مساعدة شهرية واحدة بالكاد تكفي الحليب. المطلوب: دعم غذائي لثلاثة أشهر.',
            'summary_en' => 'She lives on one monthly allowance that barely covers formula. Needed: three months of food support.',
            'story_ar' => 'فقدت أم سارة زوجها قبل سبعة أشهر، وبقيت مع طفلتها الرضيعة في غرفة مستأجرة. تعمل ساعات قليلة في مطبخ خيري مقابل وجبة، لكنها لا تستطيع تأمين الحليب بانتظام. المؤسسة الشريكة تفضّل مساعدتها ببطاقة شراء شهرية بدل السلة الجاهزة، لتختار ما تحتاجه فعلاً.',
            'story_en' => 'Umm Sara lost her husband seven months ago and stayed with her baby daughter in a rented room. She works a few hours at a charity kitchen in exchange for a meal but cannot secure formula regularly. The partner organisation prefers a monthly purchase card instead of a fixed basket so she can choose what she actually needs.',
            'factors' => [['ar' => 'أرملة منذ سبعة أشهر', 'en' => 'Widowed seven months ago'], ['ar' => 'طفلة رضيعة', 'en' => 'Infant daughter'], ['ar' => 'إيجار شهري 400 ₪', 'en' => 'Monthly rent ₪400']],
            'needs' => [['item' => ['ar' => 'بطاقة شراء شهرية', 'en' => 'Monthly purchase card'], 'qty' => 3, 'unit' => 300], ['item' => ['ar' => 'حليب أطفال (400غ)', 'en' => 'Infant formula (400g)'], 'qty' => 6, 'unit' => 38]],
            'priority_score' => 71,
            'verified_by' => 'org-prcs',
            'verified_at' => '2026-11-25',
            'last_visit_days' => 17,
            'target_amount' => 1128,
            'raised_amount' => 940,
            'currency' => 'ILS',
            'delivery_mode' => 'بطاقة شراء لدى بائع معتمد',
            'closes_in_days' => 4,
            'status' => 'published',
            'published_days_ago' => 17,
        ],
    ];

    public function run(): void
    {
        DB::transaction(function () {
            foreach (self::REGIONS as $id => [$ar, $en]) {
                Region::updateOrCreate(['id' => $id], [
                    'name' => $ar,
                    'name_en' => $en,
                    'level' => 'area',
                    'governorate' => 'Gaza',
                ]);
            }

            foreach (self::ORGS as $id => [$ar, $en]) {
                Organization::updateOrCreate(['id' => $id], [
                    'name' => $ar,
                    'name_en' => $en,
                    'type' => 'partner',
                    'status' => 'active',
                ]);
            }

            foreach (self::CASES as $row) {
                $row['last_visit_at'] = now()->subDays($row['last_visit_days']);
                $row['closes_at'] = now()->addDays($row['closes_in_days']);
                $row['published_at'] = now()->subDays($row['published_days_ago']);
                unset($row['last_visit_days'], $row['closes_in_days'], $row['published_days_ago']);

                DonationCase::updateOrCreate(['id' => $row['id']], $row);
            }

            $this->seedTracks();
        });
    }

    /** The two codes printed in the demo script, so a live demo can be walked end to end. */
    private function seedTracks(): void
    {
        $tracks = [
            'ADL-7K2M' => [
                'case' => 'ADL-C-2449',
                'amount' => 780,
                'status' => 'confirmed',
                'events' => [
                    ['received', 'done', '2026-11-18 10:24', 'منظومة عَد ل', 'ADL platform', 'تم تسجيل المبلغ وربطه بالحالة ADL-C-2449.', 'Amount recorded and linked to case ADL-C-2449.'],
                    ['verified', 'done', '2026-11-19 09:10', 'الهلال الأحمر — مكتب خان يونس', 'PRCS — Khan Younis office', 'تأكيد الحاجة ومطابقة التقرير الطبي.', 'Need confirmed against the medical report.'],
                    ['procured', 'done', '2026-11-21 14:40', 'مورد معتمد: النور للأجهزة الطبية', 'Approved supplier: Al-Nour Medical', 'فاتورة رقم 88231 — بطارية احتياطية ولوح شمسي صغير.', 'Invoice #88231 — backup battery and small solar panel.'],
                    ['delivered', 'done', '2026-11-24 11:05', 'الموظفة الميدانية ريم ص.', 'Field officer Reem S.', 'تم التسليم في منزل الأسرة بحضور فني التركيب، واختبار الجهاز لمدة 20 دقيقة.', 'Delivered at the family home with the installer present; device tested for 20 minutes.'],
                    ['confirmed', 'done', '2026-11-25 18:30', 'الأسرة عبر رمز رسالة نصية', 'The family via an SMS code', 'أكدت الأسرة الاستلام برمز من ستة أرقام.', 'The family confirmed receipt with a six-digit code.'],
                ],
                'proof' => [
                    'photoHash' => 'ph_9f31c4e8',
                    'receiptHash' => '0x7be2a91d4c81f0a2',
                    'gps' => ['ar' => 'خان يونس — مربع 7 (دقة 40م)', 'en' => 'Khan Younis — block 7 (40m accuracy)'],
                    'signatureAt' => '2026-11-25',
                    'amountSpent' => 780,
                    'items' => [
                        ['item' => ['ar' => 'بطارية احتياطية لجهاز التنفس', 'en' => 'Backup battery for the breathing device'], 'qty' => 1, 'price' => 690],
                        ['item' => ['ar' => 'تركيب واختبار', 'en' => 'Installation and testing'], 'qty' => 1, 'price' => 90],
                    ],
                ],
            ],
            'ADL-3P9Q' => [
                'case' => 'ADL-C-2481',
                'amount' => 300,
                'status' => 'procured',
                'events' => [
                    ['received', 'done', '2026-12-09 20:15', 'منظومة عَد ل', 'ADL platform', 'تم تسجيل المبلغ وربطه بالحالة ADL-C-2481.', 'Amount recorded and linked to case ADL-C-2481.'],
                    ['verified', 'done', '2026-12-10 08:45', 'الهلال الأحمر — غزة', 'PRCS — Gaza', 'الزيارة الميدانية مؤكدة، وتم اعتماد الحاجة.', 'Field visit confirmed; need approved.'],
                    ['procured', 'active', '2026-12-11 13:00', 'الهلال الأحمر — غزة', 'PRCS — Gaza', 'طلب السلال الغذائية من المستودع، التسليم المتوقع 14 كانون الأول.', 'Food baskets requested from the warehouse; expected delivery 14 December.'],
                ],
                'proof' => null,
            ],
        ];

        foreach ($tracks as $code => $t) {
            $case = DonationCase::find($t['case']);
            if (! $case) {
                continue;
            }

            $donation = Donation::updateOrCreate(['public_code' => $code], [
                'case_id' => $case->id,
                'amount' => $t['amount'],
                'currency' => 'ILS',
                'method' => 'card',
                'anonymous' => true,
                'status' => $t['status'],
            ]);

            // Keep the demo timeline: the pledge was made when its first event happened.
            $donation->timestamps = false;
            $donation->forceFill(['created_at' => $t['events'][0][2], 'updated_at' => $t['events'][0][2]])->save();
            $donation->timestamps = true;

            foreach ($t['events'] as [$stage, $status, $at, $byAr, $byEn, $noteAr, $noteEn]) {
                DonationEvent::updateOrCreate(
                    ['donation_id' => $donation->id, 'stage' => $stage],
                    [
                        'id' => 'DE-'.substr(md5($code.$stage), 0, 12),
                        'status' => $status,
                        'actor_type' => $stage === 'confirmed' ? 'family' : 'organisation',
                        'actor_label_ar' => $byAr,
                        'actor_label_en' => $byEn,
                        'note_ar' => $noteAr,
                        'note_en' => $noteEn,
                        'proof' => $stage === 'delivered' ? $t['proof'] : null,
                        'occurred_at' => $at,
                    ]
                );
            }
        }
    }
}
