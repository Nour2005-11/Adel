/* ==========================================================================
   عَد ل — بوابة المتبرع · Data source (swap point)

   Every screen reads through `source` at the bottom of this file. When
   `window.ADL_PORTAL_API` (assets/js/config.js) points at the Laravel API,
   `source` reads live cases, writes pledges and resolves tracking codes;
   otherwise it serves the curated demo records below. A failed API call
   falls back to the demo data so a presentation never shows an empty page.

   Privacy rules baked into the shape of this data:
   - No real names, phones, national IDs or exact addresses — ever.
   - A case is only public after a partner organisation's field visit.
   - Illustrations stand in for photographs of people.
   ========================================================================== */

import { fmtDate } from "./core.js";

const bi = (ar, en) => ({ ar, en });

export const CATEGORIES = [
  { id: "food", icon: "package" },
  { id: "medical", icon: "activity" },
  { id: "shelter", icon: "home" },
  { id: "water", icon: "droplet" },
  { id: "education", icon: "book" },
  { id: "winter", icon: "wind" },
];

export const categoryIcon = (id) => CATEGORIES.find((c) => c.id === id)?.icon || "package";

export const REGIONS = ["gaza", "jabalia", "khanyounis", "rafah", "deirbalah", "beitlahia"];

export const bandOf = (score) => (score >= 80 ? "critical" : score >= 60 ? "high" : "medium");

/* ---------------------------- Partner organisations ---------------------- */
export const ORGS = {
  "org-prcs": bi("الهلال الأحمر الفلسطيني", "Palestine Red Crescent"),
  "org-wfp": bi("برنامج الأغذية العالمي", "World Food Programme"),
  "org-parc": bi("جمعية الإغاثة الزراعية", "Agricultural Relief"),
  "org-taaruf": bi("مؤسسة التعاون", "Taawon"),
};

/* ---------------------------------- Cases -------------------------------- */
export const CASES = [
  {
    id: "ADL-C-2481",
    region: "gaza",
    category: "food",
    family: bi("أم محمد", "Umm Mohammed"),
    familySize: 7,
    children: 4,
    title: bi("سبعة أفراد بلا مطبخ منذ آب", "Seven people without a kitchen since August"),
    summary: bi(
      "أسرة نازحة في خيمة بغزة، الأم ترعى أربعة أطفال أصغرهم رضيع. آخر سلة غذائية وصلتها قبل 41 يوماً.",
      "A displaced family in a Gaza tent: a mother raising four children, the youngest an infant. Their last food basket arrived 41 days ago."
    ),
    story: bi(
      "تركت أم محمد بيتها في الشجاعية مع أطفالها الأربعة، وتحمل اليوم وحدها مسؤولية سبعة أفراد بينهم والدتها المسنّة. تقول إن أطفالها صاروا يأكلون وجبة واحدة في اليوم، وأنها تبيع ما تبقّى من ذهبها لشراء الحليب للرضيع. لا دخل ثابت للأسرة، وتعتمد على ما يصلها من مساعدات. زارتها جمعية شريكة ميدانياً قبل أسبوع، وثبّتت حاجتها إلى دعم غذائي شهري لثلاثة أشهر، مع حليب أطفال.",
      "Umm Mohammed left her home in Shujaiya with her four children and now carries alone the responsibility of seven people, including her elderly mother. She says the children have gone down to one meal a day, and that she has been selling the last of her gold to buy infant formula. The family has no steady income and lives on what aid reaches them. A partner organisation visited them in the field a week ago and confirmed a need for monthly food support for three months, plus infant formula."
    ),
    factors: [
      bi("نزوح كامل وبلا مطبخ خاص", "Fully displaced, no private kitchen"),
      bi("رضيع يحتاج حليباً مدعماً", "Infant needs fortified formula"),
      bi("41 يوماً منذ آخر مساعدة", "41 days since last aid"),
      bi("لا دخل ثابت للأسرة", "No stable household income"),
    ],
    score: 93,
    verifiedBy: "org-prcs",
    verifiedAt: "2026-12-04",
    lastVisit: bi("قبل 8 أيام", "8 days ago"),
    needs: [
      { item: bi("سلة غذائية شهرية", "Monthly food basket"), qty: 3, unit: 260 },
      { item: bi("حليب أطفال (400غ)", "Infant formula (400g)"), qty: 12, unit: 38 },
      { item: bi("بطاريات لمصباح الطوارئ", "Emergency lamp batteries"), qty: 4, unit: 12 },
    ],
    raised: 812,
    daysLeft: 9,
    donors: 23,
    delivery: bi("مساعدات عينية تُسلّم للأسرة", "In-kind delivery to the family"),
    updatedAt: "2026-12-11",
  },
  {
    id: "ADL-C-2477",
    region: "khanyounis",
    category: "medical",
    family: bi("أبو يوسف", "Abu Yousef"),
    familySize: 6,
    children: 3,
    title: bi("ابنة تحتاج علاجاً بعد كسر مضاعف", "Daughter needs treatment after a compound fracture"),
    summary: bi(
      "سُدِّدت آخر دفعتين في مستشفى ميداني على حساب العائلة. الدفعة الثالثة مؤجلة منذ ثلاثة أسابيع.",
      "The last two instalments at a field hospital were paid out of pocket. The third is overdue by three weeks."
    ),
    story: bi(
      "أصيبت سلمى، 12 عاماً، بكسر مضاعف في ساقها خلال انهيار جزء من الجدار المجاور لبيت الأسرة. العملية الأولى نجحت، لكن المتابعة الأسبوعية والجبس الطبي يتطلبان دفعاً لا تستطيع الأسرة تحمّله بعد أن توقّف عمل الأب في ورشة نجارة. يتابع الملف منسّق طبي في مؤسسة شريكة، وقد حدّد قيمة الدفعة المتبقية بدقة عبر فاتورة المستشفى الميداني.",
      "Salma, 12, suffered a compound fracture of her leg when part of the wall next to the family home collapsed. The first operation succeeded, but weekly follow-up and the medical cast require payments the family cannot carry since the father's carpentry work stopped. A medical coordinator at a partner organisation is following the file and has costed the remaining instalment precisely from the field hospital's invoice."
    ),
    factors: [
      bi("طفلة تحتاج علاجاً متابعاً", "Child requires continuing treatment"),
      bi("الأب بلا عمل منذ تشرين الأول", "Father out of work since October"),
      bi("دين طبي حالي 1,100 ₪", "Current medical debt ₪1,100"),
    ],
    score: 88,
    verifiedBy: "org-prcs",
    verifiedAt: "2026-12-02",
    lastVisit: bi("قبل 6 أيام", "6 days ago"),
    needs: [
      { item: bi("الدفعة الثالثة للمستشفى", "Third hospital instalment"), qty: 1, unit: 1350 },
      { item: bi("جبس طبي وتغيير شهري", "Medical cast, monthly change"), qty: 3, unit: 95 },
      { item: bi("مواصلات للمتابعة (6 زيارات)", "Transport for follow-up (6 visits)"), qty: 6, unit: 25 },
    ],
    raised: 1040,
    daysLeft: 6,
    donors: 31,
    delivery: bi("دفع مباشر للمستشفى، لا نقد للأسرة", "Paid directly to the hospital, never cash to the family"),
    updatedAt: "2026-12-10",
  },
  {
    id: "ADL-C-2470",
    region: "deirbalah",
    category: "shelter",
    family: bi("أسرة في دير البلح", "A family in Deir al-Balah"),
    familySize: 9,
    children: 5,
    title: bi("خيمة ممزقة مع دخول الشتاء", "A torn tent as winter arrives"),
    summary: bi(
      "القماش مثقوب من ثلاثة جهات، والأطفال ينامون على الأرض مباشرة. المطلوب: طقم إيواء شتوي واحد.",
      "The canvas is torn in three places and the children sleep directly on the ground. Needed: one winter shelter kit."
    ),
    story: bi(
      "تسعة أفراد في خيمة واحدة قرب دير البلح، بينهم طفلان تحت الخامسة. بعد العاصفة الأخيرة، أصبحت أرضية الخيمة رطبة، وتكرّرت إصابات الجهاز التنفسي عند الأطفال. طلبت الأسرة أرضية عازلة وبطانيات وأغطية بدلاً من النقود، والمؤسسة الشريكة تفضّل التسليم العيني لضمان وصوله في مكانه الصحيح.",
      "Nine people in one tent near Deir al-Balah, including two children under five. After the last storm the floor of the tent stayed damp and the children's respiratory infections keep returning. The family asked for an insulating floor, blankets and covers rather than cash, and the partner organisation prefers an in-kind delivery so it lands where it is needed."
    ),
    factors: [
      bi("أطفال تحت الخامسة في خيمة", "Children under five in a tent"),
      bi("أرضية رطبة بعد العاصفة", "Damp floor after the storm"),
      bi("مرض تنفسي متكرر", "Recurring respiratory illness"),
    ],
    score: 90,
    verifiedBy: "org-wfp",
    verifiedAt: "2026-12-05",
    lastVisit: bi("قبل 5 أيام", "5 days ago"),
    needs: [
      { item: bi("طقم إيواء شتوي", "Winter shelter kit"), qty: 1, unit: 1450 },
      { item: bi("أرضية عازلة (6×4م)", "Insulating floor (6×4m)"), qty: 1, unit: 420 },
      { item: bi("بطانيات شتوية", "Winter blankets"), qty: 6, unit: 55 },
    ],
    raised: 1465,
    daysLeft: 12,
    donors: 44,
    delivery: bi("تسليم عيني عبر مؤسسة شريكة", "In-kind delivery via partner organisation"),
    updatedAt: "2026-12-11",
  },
  {
    id: "ADL-C-2463",
    region: "jabalia",
    category: "water",
    family: bi("أم أحمد", "Umm Ahmed"),
    familySize: 5,
    children: 3,
    title: bi("مياه ملوّثة تُباع من صهريج", "Contaminated water bought from a tanker"),
    summary: bi(
      "تشتري الأسرة 20 لتراً يومياً بسعر مضاعف. المطلوب: فلتر منزلي وخزان آمن لثلاثة أشهر.",
      "The family buys 20 litres a day at double the price. Needed: a household filter and a safe tank."
    ),
    story: bi(
      "تحصل الأسرة على مياهها من صهريج خاص مكلف، وغالباً لا تكون صالحة للشرب، ما أدى إلى إصابات معوية متكررة عند الأطفال الثلاثة. اختبر فريق ميداني عيّنة وأوصى بفلتر منزلي وخزان بلاستيكي مغلق بدل الشراء اليومي، وهو أرخص على المدى المتوسط وأأمن للأطفال.",
      "The family buys its water from an expensive private tanker, often not fit for drinking, which has led to repeated intestinal infections in the three children. A field team tested a sample and recommended a household filter and a sealed plastic tank instead of daily buying, which is cheaper over time and safer for the children."
    ),
    factors: [
      bi("ثلاثة إصابات معوية هذا الشهر", "Three intestinal infections this month"),
      bi("سعر المياه مضاعف", "Water at double price"),
      bi("لا يوجد خزان آمن", "No safe storage tank"),
    ],
    score: 84,
    verifiedBy: "org-parc",
    verifiedAt: "2026-12-01",
    lastVisit: bi("قبل 11 يوماً", "11 days ago"),
    needs: [
      { item: bi("فلتر مياه منزلي", "Household water filter"), qty: 1, unit: 390 },
      { item: bi("خزان بلاستيكي مغلق 500 لتر", "Sealed 500L tank"), qty: 1, unit: 460 },
      { item: bi("أكياس مياه مأمونة (شهر)", "Safe water sachets (one month)"), qty: 2, unit: 120 },
    ],
    raised: 420,
    daysLeft: 18,
    donors: 9,
    delivery: bi("تركيب الفلتر بيد فني من المؤسسة", "Filter installed by an organisation technician"),
    updatedAt: "2026-12-09",
  },
  {
    id: "ADL-C-2455",
    region: "rafah",
    category: "education",
    family: bi("أم ليان", "Umm Layan"),
    familySize: 8,
    children: 5,
    title: bi("خمسة أطفال خرجوا من المدرسة قبل عام", "Five children out of school for a year"),
    summary: bi(
      "لا مقاعد ولا حقيبة ولا دفتر في خيمة مكتظّة. المطلوب: عودة ثلاثة أطفال إلى صفوف تعليم بديل.",
      "No desks, no bag, no notebook in an overcrowded tent. Needed: three children back in alternative classes."
    ),
    story: bi(
      "توقّف تعليم خمسة أطفال من أسرة نازحة في رفح قبل عام. الأم تجيد القراءة وتساعدهم في المنزل حين تتوفر الورقة. تقترح المؤسسة الشريكة تسجيل ثلاثة منهم في صفوف تعليم بديل وتأمين حقائب وكتب وزي مدرسي، مع متابعة شهرية للتسرب. الجدّة الكبرى ترعى طفلين آخرين لا يستطيعان الالتحاق الآن.",
      "Five children of a displaced family in Rafah have been out of school for a year. The mother can read and helps them at home when paper is available. The partner organisation proposes enrolling three of them in alternative classes with bags, books and uniforms, plus monthly follow-up on attendance. The grandmother looks after two others who cannot attend yet."
    ),
    factors: [
      bi("خمسة أطفال خارج التعليم", "Five children out of school"),
      bi("أسرة ترأسها امرأة", "Female-headed household"),
      bi("لا مواد دراسية إطلاقاً", "No learning materials at all"),
    ],
    score: 78,
    verifiedBy: "org-taaruf",
    verifiedAt: "2026-11-29",
    lastVisit: bi("قبل 13 يوماً", "13 days ago"),
    needs: [
      { item: bi("رسوم فصل تعليم بديل لطفل", "Alternative class fee per child"), qty: 3, unit: 240 },
      { item: bi("حقيبة وقرطاسية", "School bag and stationery"), qty: 3, unit: 85 },
      { item: bi("زي مدرسي", "School uniform"), qty: 3, unit: 70 },
    ],
    raised: 705,
    daysLeft: 21,
    donors: 17,
    delivery: bi("تسجيل مباشر مع المؤسسة التعليمية الشريكة", "Enrolment handled directly with the partner school"),
    updatedAt: "2026-12-08",
  },
  {
    id: "ADL-C-2449",
    region: "beitlahia",
    category: "medical",
    family: bi("أبو رامي", "Abu Rami"),
    familySize: 4,
    children: 2,
    title: bi("أب يحتاج جهاز تنفس مساعد ليلي", "Father needs nightly breathing support"),
    summary: bi(
      "جهاز CPAP يُستهلك سريعاً بسبب انقطاع الكهرباء المتكرر. المطلوب: جهاز مع بطارية احتياطية.",
      "The CPAP device degrades quickly with frequent power cuts. Needed: a device with a backup battery."
    ),
    story: bi(
      "يعاني أبو رامي من انقطاع النفس النومي الحاد، ووصف له الطبيب جهاز ضغط إيجابي مستمر. الجهاز المستعار من قريب بدأ يتعطل مع انقطاع الكهرباء المتكرر، ويخشى الفريق الطبي أن يتوقف علاجه. تكلفة الجهاز مع بطارية شمسية صغيرة محدّدة بعرض سعر من مورد محلي.",
      "Abu Rami suffers from severe sleep apnoea and has been prescribed a continuous positive airway pressure device. The borrowed unit is failing with repeated power cuts and the medical team fears his treatment will stop. The cost of a device with a small solar battery is fixed by a local supplier's quote."
    ),
    factors: [
      bi("حالة طبية مزمنة موثّقة بتقرير", "Chronic condition documented by report"),
      bi("الجهاز المستعار على وشك التعطل", "Borrowed device close to failure"),
      bi("انقطاع كهرباء يومي", "Daily power cuts"),
    ],
    score: 82,
    verifiedBy: "org-prcs",
    verifiedAt: "2026-11-30",
    lastVisit: bi("قبل 12 يوماً", "12 days ago"),
    needs: [
      { item: bi("جهاز CPAP", "CPAP device"), qty: 1, unit: 2100 },
      { item: bi("بطارية احتياطية ولوح شمسي صغير", "Backup battery and small solar panel"), qty: 1, unit: 780 },
      { item: bi("كمامة وأنبوب (3 أشهر)", "Mask and tubing (3 months)"), qty: 3, unit: 90 },
    ],
    raised: 1980,
    daysLeft: 15,
    donors: 26,
    delivery: bi("تسليم الجهاز عبر فريق طبي مع تدريب على الاستخدام", "Device handed over by a medical team with training"),
    updatedAt: "2026-12-07",
  },
  {
    id: "ADL-C-2440",
    region: "gaza",
    category: "winter",
    family: bi("أسرة في حي الزيتون", "A family in Zaytoun"),
    familySize: 6,
    children: 4,
    title: bi("لا مدفأة ولا ملابس شتوية", "No heater, no winter clothes"),
    summary: bi(
      "أربعة أطفال ينامون بملابسهم لأن البطانيات ابتلّت. المطلوب: ملابس شتوية ومدفأة آمنة.",
      "Four children sleep in their clothes because the blankets got wet. Needed: winter clothes and a safe heater."
    ),
    story: bi(
      "في غرفة واحدة بلا نوافذ، تعيش أسرة من ستة أفراد. تسرّبت مياه الأمطار إلى البطانيات قبل أسبوعين، ولم تجفّ بعد. طلبت الأم ملابس شتوية بمقاسات محدّدة ومدفأة كهربائية صغيرة آمنة للأطفال، وأكدت الزائرة الميدانية أن الغرفة بحاجة إلى عزل بسيط للنافذة المكسورة أيضاً.",
      "In a single room with no windows, a family of six lives. Rainwater soaked the blankets two weeks ago and they have not dried. The mother asked for winter clothes in specific sizes and a small, safe electric heater for the children, and the field visitor confirmed the room also needs basic insulation over a broken window."
    ),
    factors: [
      bi("بطانيات مبتلّة منذ أسبوعين", "Blankets wet for two weeks"),
      bi("نافذة مكسورة بلا عزل", "Broken window, no insulation"),
      bi("أطفال تحت العاشرة", "Children under ten"),
    ],
    score: 76,
    verifiedBy: "org-wfp",
    verifiedAt: "2026-11-27",
    lastVisit: bi("قبل 15 يوماً", "15 days ago"),
    needs: [
      { item: bi("طقم ملابس شتوية لطفل", "Winter clothing set per child"), qty: 4, unit: 140 },
      { item: bi("بطانيات شتوية", "Winter blankets"), qty: 4, unit: 55 },
      { item: bi("مدفأة كهربائية آمنة", "Safe electric heater"), qty: 1, unit: 310 },
      { item: bi("عزل نافذة", "Window insulation"), qty: 1, unit: 90 },
    ],
    raised: 655,
    daysLeft: 24,
    donors: 19,
    delivery: bi("تسليم عيني في مركز توزيع قريب", "In-kind delivery at a nearby distribution point"),
    updatedAt: "2026-12-06",
  },
  {
    id: "ADL-C-2432",
    region: "khanyounis",
    category: "food",
    family: bi("أم سارة", "Umm Sara"),
    familySize: 3,
    children: 1,
    title: bi("أرملة شابة مع طفلة رضيعة", "A young widow with a baby daughter"),
    summary: bi(
      "تعيش على مساعدة شهرية واحدة بالكاد تكفي الحليب. المطلوب: دعم غذائي لثلاثة أشهر.",
      "She lives on one monthly allowance that barely covers formula. Needed: three months of food support."
    ),
    story: bi(
      "فقدت أم سارة زوجها قبل سبعة أشهر، وبقيت مع طفلتها الرضيعة في غرفة مستأجرة. تعمل ساعات قليلة في مطبخ خيري مقابل وجبة، لكنها لا تستطيع تأمين الحليب بانتظام. المؤسسة الشريكة تفضّل مساعدتها ببطاقة شراء شهرية بدل السلة الجاهزة، لتختار ما تحتاجه فعلاً.",
      "Umm Sara lost her husband seven months ago and stayed with her baby daughter in a rented room. She works a few hours at a charity kitchen in exchange for a meal but cannot secure formula regularly. The partner organisation prefers a monthly purchase card instead of a fixed basket so she can choose what she actually needs."
    ),
    factors: [
      bi("أرملة منذ سبعة أشهر", "Widowed seven months ago"),
      bi("طفلة رضيعة", "Infant daughter"),
      bi("إيجار شهري 400 ₪", "Monthly rent ₪400"),
    ],
    score: 71,
    verifiedBy: "org-prcs",
    verifiedAt: "2026-11-25",
    lastVisit: bi("قبل 17 يوماً", "17 days ago"),
    needs: [
      { item: bi("بطاقة شراء شهرية", "Monthly purchase card"), qty: 3, unit: 300 },
      { item: bi("حليب أطفال (400غ)", "Infant formula (400g)"), qty: 6, unit: 38 },
    ],
    raised: 940,
    daysLeft: 4,
    donors: 12,
    delivery: bi("بطاقة شراء لدى بائع معتمد", "Purchase card at an approved vendor"),
    updatedAt: "2026-12-11",
  },
];

CASES.forEach((c) => {
  c.target = c.needs.reduce((sum, n) => sum + n.qty * n.unit, 0);
  c.band = bandOf(c.score);
});

export const caseById = (id) => CASES.find((c) => c.id === String(id || "").toUpperCase()) || null;
export const progressOf = (c) => Math.min(100, Math.round((c.raised / c.target) * 100));
export const remainingOf = (c) => Math.max(0, c.target - c.raised);

export function caseStats() {
  return {
    cases: CASES.length,
    people: CASES.reduce((n, c) => n + c.familySize, 0),
    children: CASES.reduce((n, c) => n + c.children, 0),
    raised: CASES.reduce((n, c) => n + c.raised, 0),
  };
}

/* -------------------------------- Tracking -------------------------------- */
export const STAGES = [
  { key: "received", icon: "check-circle" },
  { key: "verified", icon: "shield" },
  { key: "procured", icon: "package" },
  { key: "delivered", icon: "truck" },
  { key: "confirmed", icon: "users" },
];

export const DEMO_TRACKS = {
  "ADL-7K2M": {
    code: "ADL-7K2M",
    caseId: "ADL-C-2449",
    amount: 780,
    anonymous: true,
    createdAt: "2026-11-18T10:24:00",
    method: bi("تحويل بنكي", "Bank transfer"),
    stages: [
      { key: "received", status: "done", at: "2026-11-18T10:24:00", by: bi("منظومة عَد ل", "ADL platform"), note: bi("تم تسجيل المبلغ وربطه بالحالة ADL-C-2449.", "Amount recorded and linked to case ADL-C-2449.") },
      { key: "verified", status: "done", at: "2026-11-19T09:10:00", by: bi("الهلال الأحمر — مكتب خان يونس", "PRCS — Khan Younis office"), note: bi("تأكيد الحاجة ومطابقة التقرير الطبي.", "Need confirmed against the medical report.") },
      { key: "procured", status: "done", at: "2026-11-21T14:40:00", by: bi("مورد معتمد: النور للأجهزة الطبية", "Approved supplier: Al-Nour Medical"), note: bi("فاتورة رقم 88231 — بطارية احتياطية ولوح شمسي صغير.", "Invoice #88231 — backup battery and small solar panel.") },
      { key: "delivered", status: "done", at: "2026-11-24T11:05:00", by: bi("الموظفة الميدانية ريم ص.", "Field officer Reem S."), note: bi("تم التسليم في منزل الأسرة بحضور فني التركيب، واختبار الجهاز لمدة 20 دقيقة.", "Delivered at the family home with the installer present; device tested for 20 minutes.") },
      { key: "confirmed", status: "done", at: "2026-11-25T18:30:00", by: bi("الأسرة عبر رمز رسالة نصية", "The family via an SMS code"), note: bi("أكدت الأسرة الاستلام برمز من ستة أرقام.", "The family confirmed receipt with a six-digit code.") },
    ],
    proof: {
      photoHash: "ph_9f31c4e8",
      receiptHash: "0x7be2a91d4c81f0a2",
      officer: bi("ريم صالح", "Reem Saleh"),
      gps: bi("خان يونس — مربع 7 (دقة 40م)", "Khan Younis — block 7 (40m accuracy)"),
      signatureAt: "2026-11-25",
      amountSpent: 780,
      items: [
        { item: bi("بطارية احتياطية لجهاز التنفس", "Backup battery for the breathing device"), qty: 1, price: 690 },
        { item: bi("تركيب واختبار", "Installation and testing"), qty: 1, price: 90 },
      ],
    },
  },
  "ADL-3P9Q": {
    code: "ADL-3P9Q",
    caseId: "ADL-C-2481",
    amount: 300,
    anonymous: true,
    createdAt: "2026-12-09T20:15:00",
    method: bi("بطاقة بنكية", "Bank card"),
    stages: [
      { key: "received", status: "done", at: "2026-12-09T20:15:00", by: bi("منظومة عَد ل", "ADL platform"), note: bi("تم تسجيل المبلغ وربطه بالحالة ADL-C-2481.", "Amount recorded and linked to case ADL-C-2481.") },
      { key: "verified", status: "done", at: "2026-12-10T08:45:00", by: bi("الهلال الأحمر — غزة", "PRCS — Gaza"), note: bi("الزيارة الميدانية مؤكدة، وتم اعتماد الحاجة.", "Field visit confirmed; need approved.") },
      { key: "procured", status: "active", at: "2026-12-11T13:00:00", by: bi("الهلال الأحمر — غزة", "PRCS — Gaza"), note: bi("طلب السلال الغذائية من المستودع، التسليم المتوقع 14 كانون الأول.", "Food baskets requested from the warehouse; expected delivery 14 December.") },
      { key: "delivered", status: "pending", at: null, by: null, note: bi("سيصلك إشعار عند التسليم.", "You will be notified on delivery.") },
      { key: "confirmed", status: "pending", at: null, by: null, note: bi("تؤكد الأسرة الاستلام برمز خاص.", "The family confirms receipt with a private code.") },
    ],
    proof: null,
  },
};

/* ---------------------------- Local pledge store ------------------------- */
const PLEDGE_KEY = "adl.portal.pledges";

function readPledges() {
  try {
    return JSON.parse(localStorage.getItem(PLEDGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function writePledges(list) {
  localStorage.setItem(PLEDGE_KEY, JSON.stringify(list.slice(0, 50)));
}

function randomCode() {
  const alphabet = "ACDEFGHJKLMNPQRTUVWXY3456789";
  let out = "";
  for (let i = 0; i < 4; i += 1) out += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `ADL-${out}`;
}

/* --------------------------- Local (demo) source ------------------------- */
function localList({ region = "", category = "", q = "", sort = "need" } = {}) {
  const needle = q.trim().toLowerCase();
  const text = (c) => [c.title.ar, c.title.en, c.summary.ar, c.summary.en, c.family.ar, c.family.en, c.id].join(" ").toLowerCase();

  const rows = CASES.filter((c) => !region || c.region === region)
    .filter((c) => !category || c.category === category)
    .filter((c) => !needle || text(c).includes(needle));

  const key = {
    need: (c) => -c.score,
    gap: (c) => -(c.target - c.raised),
    urgent: (c) => c.daysLeft,
  }[sort] || ((c) => -c.score);

  return [...rows].sort((a, b) => key(a) - key(b));
}

function localPledge({ caseId, amount, method = "cash", contact = "", anonymous = false }) {
  const c = caseById(caseId);
  if (!c) throw new Error("NOT_FOUND");
  if (!(Number(amount) > 0)) throw new Error("INVALID_AMOUNT");
  const pledge = {
    code: randomCode(),
    caseId: c.id,
    amount: Math.min(Math.round(Number(amount)), remainingOf(c)),
    method,
    contact,
    anonymous,
    createdAt: new Date().toISOString(),
  };
  writePledges([pledge, ...readPledges()]);
  return pledge;
}

function localTracking(code) {
  const clean = String(code || "").trim().toUpperCase();
  const seeded = DEMO_TRACKS[clean];
  if (seeded) return seeded;
  const mine = readPledges().find((p) => p.code === clean);
  if (!mine) return null;
  return {
    ...mine,
    method: bi("محاكاة دفع (نسخة تجريبية)", "Simulated payment (demo)"),
    stages: [
      { key: "received", status: "done", at: mine.createdAt, by: bi("منظومة عَد ل", "ADL platform"), note: bi("تم تسجيل تعهدك وربطه بالحالة.", "Your pledge was recorded and linked to the case.") },
      { key: "verified", status: "active", at: null, by: bi("المؤسسة الشريكة", "Partner organisation"), note: bi("تراجع المؤسسة الشريكة الحالة خلال 24 ساعة عادةً.", "The partner organisation usually reviews the case within 24 hours.") },
      { key: "procured", status: "pending", at: null, by: null, note: "" },
      { key: "delivered", status: "pending", at: null, by: null, note: "" },
      { key: "confirmed", status: "pending", at: null, by: null, note: "" },
    ],
    proof: null,
  };
}

/* ----------------------------- API plumbing ------------------------------ */
/* Set window.ADL_PORTAL_API (or <meta name="adl-portal-api">) to the API
   origin, e.g. "https://adl-backend-80a1.onrender.com/api/v1". Empty means
   the portal runs on the curated demo data below. When set, every read goes
   to the backend and falls back to the demo data only if the API is
   unreachable — a presentation never shows an empty page. */
const CONFIGURED = (
  (typeof window !== "undefined" && window.ADL_PORTAL_API) ||
  (typeof document !== "undefined" && document.querySelector('meta[name="adl-portal-api"]')?.content) ||
  ""
).replace(/\/+$/, "");

export const apiMode = () => CONFIGURED !== "";

const CACHE_KEY = "adl.portal.cases.cache";
const CACHE_TTL = 60 * 1000; // a newly published case appears within a minute

async function apiGet(path) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(CONFIGURED + path, { headers: { Accept: "application/json" }, signal: ctrl.signal });
    const json = await res.json().catch(() => null);
    if (!res.ok || json?.error) throw new Error(json?.error?.message || `HTTP ${res.status}`);
    return json;
  } finally {
    clearTimeout(timer);
  }
}

async function apiPost(path, body) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(CONFIGURED + path, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
    const json = await res.json().catch(() => null);
    if (!res.ok || json?.error) throw new Error(json?.error?.message || `HTTP ${res.status}`);
    return json;
  } finally {
    clearTimeout(timer);
  }
}

const asText = (value) => (value && typeof value === "object" ? value : bi(value || "", value || ""));

/** Backend case shape → the shape the pages render. */
function fromApiCase(a) {
  return {
    id: a.id,
    region: a.region,
    category: a.category,
    family: bi(a.alias, a.alias),
    familySize: a.familySize ?? 1,
    children: a.children ?? 0,
    title: a.headline || bi("", ""),
    summary: a.summary || bi("", ""),
    story: a.story || bi("", ""),
    factors: a.factors || [],
    score: a.score ?? 0,
    band: a.band || bandOf(a.score ?? 0),
    verifiedBy: ORGS[a.verifiedBy] || asText(a.verifiedBy),
    lastVisit: a.lastVisitAt ? fmtDate(a.lastVisitAt) : "—",
    needs: a.needs || [],
    target: a.target ?? 0,
    raised: a.raised ?? 0,
    daysLeft: a.daysLeft ?? 0,
    donors: a.donors ?? 0,
    delivery: a.deliveryMode === "cash"
      ? bi("دعم نقدي عبر المؤسسة الشريكة", "Cash support through the partner")
      : bi("تسليم عيني عبر مؤسسة شريكة", "In-kind delivery via partner organisation"),
    updatedAt: a.updatedAt,
  };
}

/** Backend tracking shape → the shape the tracker renders. */
function fromApiTracking(t) {
  return {
    code: t.code,
    caseId: t.case?.id || "",
    case: t.case || null,
    amount: t.amount,
    currency: t.currency,
    anonymous: true,
    createdAt: t.createdAt,
    method: bi("بوابة الدفع", "Payment gateway"),
    stages: (t.stages || []).map((s) => ({ key: s.key, status: s.status, at: s.at, by: s.by, note: s.note })),
    proof: t.proof,
  };
}

/* ------------------------- Data source (swap point) ---------------------- */
export const source = {
  /** "live" when the portal reads the backend, "demo" otherwise. */
  mode: CONFIGURED ? "live" : "demo",

  async stats() {
    if (CONFIGURED) {
      try {
        const totals = (await apiGet("/portal/cases?pageSize=1"))?.meta?.totals;
        if (totals) {
          return {
            cases: totals.cases ?? 0,
            people: totals.people ?? 0,
            children: totals.children ?? 0,
            raised: totals.raised ?? 0,
          };
        }
      } catch {
        /* fall through to the demo figures */
      }
    }
    return caseStats();
  },

  async listCases(filters = {}) {
    const plain = !filters.q && !filters.region && !filters.category;
    if (CONFIGURED) {
      try {
        const cached = plain ? JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null") : null;
        const rows = cached && Date.now() - cached.ts < CACHE_TTL
          ? cached.rows
          : (await apiGet(`/portal/cases?${new URLSearchParams({
              pageSize: 50,
              ...(filters.region ? { region: filters.region } : {}),
              ...(filters.category ? { category: filters.category } : {}),
              ...(filters.q ? { q: filters.q } : {}),
              ...(filters.sort ? { sort: filters.sort } : {}),
            })}`)).data.map(fromApiCase);

        if (plain) sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), rows }));
        return rows;
      } catch {
        return localList(filters);
      }
    }
    return localList(filters);
  },

  async getCase(id) {
    if (CONFIGURED) {
      try {
        return fromApiCase((await apiGet(`/portal/cases/${encodeURIComponent(id)}`)).data);
      } catch {
        return caseById(id);
      }
    }
    return caseById(id);
  },

  async createPledge({ caseId, amount, method = "cash", contact = "", anonymous = false }) {
    if (CONFIGURED) {
      const json = await apiPost("/portal/pledges", { caseId, amount, method, contact, anonymous });
      const pledge = {
        code: json.data.code,
        caseId,
        amount: json.data.amount,
        method,
        anonymous,
        createdAt: new Date().toISOString(),
        live: true,
      };
      writePledges([pledge, ...readPledges()]);
      return pledge;
    }
    return localPledge({ caseId, amount, method, contact, anonymous });
  },

  async getTracking(code) {
    if (CONFIGURED) {
      try {
        return fromApiTracking((await apiGet(`/portal/tracking/${encodeURIComponent(String(code).trim().toUpperCase())}`)).data);
      } catch {
        return localTracking(code);
      }
    }
    return localTracking(code);
  },

  async myPledges() {
    const rows = readPledges();
    return Promise.all(
      rows.map(async (p) => ({ ...p, case: (p.live ? await this.getCase(p.caseId) : null) || caseById(p.caseId) }))
    );
  },

  async clearPledges() {
    writePledges([]);
    sessionStorage.removeItem(CACHE_KEY);
  },
};
