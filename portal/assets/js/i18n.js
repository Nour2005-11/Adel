/* ==========================================================================
   عَد ل — بوابة المتبرع · Internationalisation (Arabic first, RTL/LTR)
   ========================================================================== */

const DICT = {
  "app.name": ["عَد ل", "ADL"],
  "app.tagline": ["تنسيق المساعدات الإنسانية", "Humanitarian aid coordination"],
  "give.brandSub": ["بوابة المتبرع", "Donor portal"],
  "give.topnote": ["منظومة تنسيق مستقلة تعمل مع مؤسسات شريكة", "An independent coordination platform working with partner organisations"],

  "nav.home": ["الرئيسية", "Home"],
  "nav.cases": ["أسر تنتظر", "Waiting families"],
  "nav.case": ["ملف الحالة", "Case file"],
  "nav.track": ["تتبّع تبرعك", "Track your gift"],
  "nav.mine": ["تبرعاتي", "My giving"],
  "nav.orgLogin": ["دخول المؤسسات", "Organisation sign-in"],
  "nav.menu": ["التنقل", "Navigation"],

  "common.view": ["عرض الحالة", "View case"],
  "common.back": ["رجوع", "Back"],
  "common.loading": ["جارٍ التحميل…", "Loading…"],
  "common.copy": ["نسخ", "Copy"],
  "common.copied": ["تم النسخ", "Copied"],
  "common.close": ["إغلاق", "Close"],
  "common.optional": ["اختياري", "Optional"],
  "common.required": ["مطلوب", "Required"],
  "common.nis": ["₪", "₪"],

  /* Home */
  "home.eyebrow": ["منظومة عَد ل · بوابة المتبرع", "ADL platform · donor portal"],
  "home.title1": ["اختر الأسرة التي", "Choose the family you"],
  "home.titleAccent": ["تقف معها", "stand with"],
  "home.title2": ["— وتابع وصول تبرعك خطوة بخطوة", "— and follow your gift, step by step"],
  "home.lead": [
    "لا نعرض صوراً ولا قصصاً غير موثّقة. كل أسرة هنا زارها فريق ميداني من مؤسسة شريكة، وسُجّلت حاجتها في ملف واحد لا يتكرر بين المؤسسات. أنت تختار من تقف معه، وأنت تعرف ما وصل إليه.",
    "No stock photos and no unverified stories. Every family here was visited by a partner organisation's field team, and their need is recorded in one file that does not duplicate across organisations. You choose who you stand with, and you see what reached them.",
  ],
  "home.ctaPrimary": ["تصفّح الأسر", "Browse families"],
  "home.ctaSecondary": ["كيف يصل تبرعك", "How your gift arrives"],
  "home.note": [
    "لا تُعرض أسماء حقيقية ولا مواقع دقيقة. الحالات معروضة بأسماء مستعارة، وصورها توضيحية.",
    "No real names or exact locations are shown. Cases use pseudonyms and illustrative images.",
  ],
  "home.figFamilies": ["أسر تنتظر", "Families waiting"],
  "home.figPeople": ["أفراد", "People"],
  "home.figChildren": ["منهم أطفال", "Of them children"],
  "home.figRaised": ["تعهدات مؤكدة", "Confirmed pledges"],
  "home.asideTitle": ["الوضع هذا الأسبوع", "This week"],
  "home.asideFoot": [
    "الأرقام تُحدَّث من ملفات المؤسسات الشريكة، لا من عدد الزيارات.",
    "Figures come from partner organisations' case files, not from page visits.",
  ],

  /* Filters */
  "filters.all": ["الكل", "All"],
  "filters.search": ["ابحث بالرمز أو المنطقة", "Search by reference or area"],
  "filters.region": ["المنطقة", "Area"],
  "filters.allRegions": ["كل المناطق", "All areas"],
  "filters.sort": ["الترتيب", "Sort"],
  "filters.sortNeed": ["الأشد احتياجاً", "Greatest need"],
  "filters.sortGap": ["أكبر فجوة تمويل", "Largest funding gap"],
  "filters.sortUrgent": ["الأقرب موعداً", "Closing soonest"],
  "filters.results": ["حالة معروضة", "cases shown"],
  "filters.clear": ["مسح التصفية", "Clear filters"],
  "filters.emptyTitle": ["لا توجد حالة مطابقة", "No matching case"],
  "filters.emptyText": ["جرّب منطقة أخرى أو أزل التصفية لرؤية كل الأسر المنتظرة.", "Try another area or clear the filters to see every waiting family."],

  /* Case card */
  "card.family": ["الأسرة", "Family"],
  "card.members": ["أفراد", "people"],
  "card.children": ["أطفال", "children"],
  "card.daysLeft": ["متبقٍ {n} يوماً", "{n} days left"],
  "card.funded": ["تم تأمين {p}%", "{p}% funded"],
  "card.view": ["عرض الحالة", "View case"],
  "card.raisedOf": ["من {t}", "of {t}"],

  /* How it works */
  "how.eyebrow": ["آلية العمل", "How it works"],
  "how.title": ["كيف يصل تبرعك", "How your gift arrives"],
  "how.lead": [
    "أربع مراحل، كل واحدة مسجّلة باسم الجهة التي نفّذتها ووقتها. لا يُغلق الملف إلا بتأكيد الأسرة نفسها.",
    "Four stages, each recorded with the party that carried it out and the time it happened. A file is never closed without the family's own confirmation.",
  ],
  "how.s1Title": ["تختار وتعِد", "You choose and pledge"],
  "how.s1Text": ["تختار الحالة والمبلغ. يُسجَّل تعهدك برمز خاص يمكنك تتبّعه في أي وقت."],
  "how.s2Title": ["المؤسسة تتحقق", "The organisation verifies"],
  "how.s2Text": ["مؤسسة شريكة تراجع الملف والزيارة الميدانية خلال 24 ساعة قبل أي صرف."],
  "how.s3Title": ["الشراء والتسليم", "Purchase and delivery"],
  "how.s3Text": ["يُشترى ما تحتاجه الأسرة فعلاً، ويُسلَّم بحضور موظف ميداني مع إثبات."],
  "how.s4Title": ["الأسرة تؤكد", "The family confirms"],
  "how.s4Text": ["تؤكد الأسرة الاستلام برمز خاص، ويظهر ذلك في صفحة تتبّعك."],

  /* Case page */
  "case.crumbHome": ["الأسر", "Families"],
  "case.story": ["القصة", "The story"],
  "case.why": ["لماذا هذه الأولوية؟", "Why this priority?"],
  "case.whyNote": [
    "الترتيب يرتّب ولا يستبعد. أي أسرة هنا مؤهلة للدعم بغض النظر عن ترتيبها.",
    "The ranking orders families; it never excludes them. Every family here is eligible regardless of rank.",
  ],
  "case.needs": ["ما تحتاجه الأسرة", "What the family needs"],
  "case.item": ["البند", "Item"],
  "case.qty": ["الكمية", "Quantity"],
  "case.unit": ["سعر الوحدة", "Unit price"],
  "case.line": ["الإجمالي", "Line total"],
  "case.total": ["إجمالي الحاجة", "Total need"],
  "case.verified": ["تحقق ميداني", "Field verification"],
  "case.verifiedBy": ["بواسطة {org}", "By {org}"],
  "case.lastVisit": ["آخر زيارة {when}", "Last visit {when}"],
  "case.updated": ["آخر تحديث {when}", "Updated {when}"],
  "case.privacy": [
    "نعرض أسماء مستعارة فقط. لا هواتف، ولا عناوين دقيقة، ولا صور لأشخاص حقيقيين.",
    "Only pseudonyms are shown. No phone numbers, no exact addresses, no photos of real people.",
  ],

  /* Donate panel */
  "donate.title": ["ادعم هذه الحالة", "Support this case"],
  "donate.remaining": ["المتبقي لتغطية الحالة", "Remaining to fully fund"],
  "donate.chooseAmount": ["اختر المبلغ", "Choose an amount"],
  "donate.custom": ["مبلغ آخر", "Other amount"],
  "donate.full": ["تغطية المتبقي كاملاً", "Cover the full remainder"],
  "donate.method": ["طريقة الوصول", "How it reaches the family"],
  "donate.methodCash": ["دعم نقدي عبر المؤسسة الشريكة", "Cash support through the partner"],
  "donate.methodCashText": ["يصرف وفق فاتورة أو بطاقة شراء، ويظهر إثباته في التتبّع."],
  "donate.methodInkind": ["مساعدات عينية", "In-kind items"],
  "donate.methodInkindText": ["يُشترى البند المحدد ويُسلَّم بحضور موظف ميداني."],
  "donate.anonymous": ["أفضّل عدم ذكر اسمي", "I prefer to stay anonymous"],
  "donate.contact": ["بريد أو هاتف لمتابعة تبرعك", "Email or phone for updates"],
  "donate.contactHint": ["اختياري — يُستخدم لإرسال رمز التتبّع فقط.", "Optional — used only to send your tracking code."],
  "donate.consent": ["أفهم أن هذا تعهّد وليس دفعة فورية في النسخة التجريبية.", "I understand this is a pledge, not an immediate payment, in this demo."],
  "donate.submit": ["تأكيد التعهّد", "Confirm pledge"],
  "donate.fine": [
    "لا تُخصم أي مبالغ في هذه النسخة التجريبية. عند التشغيل، يُحوَّل المبلغ إلى حساب المؤسسة الشريكة المخصّص للحالات، ويُرَدّ أو يُنقل إلى حالة أخرى خلال 14 يوماً إذا تعذّر التنفيذ.",
    "No money is charged in this demo. In production, funds go to the partner's designated case account and are refunded or moved to another case within 14 days if delivery is not possible.",
  ],
  "donate.error": ["تعذّر إنشاء التعهّد. تحقق من المبلغ وحاول مرة أخرى.", "Could not create the pledge. Check the amount and try again."],

  "confirm.title": ["تعهّدك مسجّل", "Your pledge is recorded"],
  "confirm.text": [
    "احفظ هذا الرمز. أي أحد يحمله يستطيع رؤية حالة التعهّد فقط، لا بياناتك.",
    "Keep this code. Anyone holding it can see the pledge status only, never your details.",
  ],
  "confirm.track": ["تتبّع التعهّد", "Track the pledge"],
  "confirm.another": ["ادعم حالة أخرى", "Support another case"],

  /* Track */
  "track.title": ["تتبّع تبرعك", "Track your gift"],
  "track.lead": [
    "أدخل رمز التعهّد الذي وصلك. الرمز يعمل كسر مشترك: من يملكه يرى حالة التعهّد فقط، بلا اسمك ولا رقمك.",
    "Enter the pledge code you received. The code is a shared secret: it shows the pledge status only, never your name or number.",
  ],
  "track.code": ["رمز التعهّد", "Pledge code"],
  "track.search": ["تتبّع", "Track"],
  "track.notFound": ["لم نجد تعهداً بهذا الرمز. تحقق من الأحرف وحاول مرة أخرى.", "No pledge found for this code. Check the characters and try again."],
  "track.demo": ["رموز للتجربة", "Demo codes"],
  "track.demoNote": ["جرّب رمزاً من هذه الرموز لرؤية التتبّع كاملاً.", "Try one of these to see a full tracking record."],
  "track.case": ["الحالة المرتبطة", "Linked case"],
  "track.amount": ["المبلغ المعهود", "Pledged amount"],
  "track.method": ["طريقة الدفع", "Payment method"],
  "track.created": ["تاريخ التعهّد", "Pledged on"],
  "track.progress": ["مسار التعهّد", "Pledge journey"],
  "track.proof": ["إثبات التسليم", "Proof of delivery"],
  "track.proofNote": [
    "الصورة والفاتورة محفوظتان مع بصمة رقمية. أي تعديل عليهما يُكشف.",
    "The photo and receipt are stored with a digital fingerprint. Any change to them is detectable.",
  ],
  "track.photo": ["صورة التسليم", "Delivery photo"],
  "track.photoPlaceholder": ["الصورة محفوظة في أرشيف المؤسسة الشريكة ولا تُعرض علناً حمايةً للأسرة.", "The photo is held in the partner's archive and is not shown publicly, to protect the family."],
  "track.spent": ["ما أُنفق فعلاً", "What was actually spent"],
  "track.officer": ["الموظف الميداني", "Field officer"],
  "track.location": ["الموقع التقريبي", "Approximate location"],
  "track.signature": ["تأكيد الأسرة", "Family confirmation"],
  "track.hash": ["بصمة السجل", "Record fingerprint"],
  "track.notYet": ["لم تُسجَّل بعد", "Not recorded yet"],
  "track.empty": ["لا يوجد إثبات تسليم بعد", "No proof of delivery yet"],
  "track.emptyText": ["يظهر الإثبات هنا مباشرة بعد التسليم الميداني وتأكيد الأسرة.", "Proof appears here right after field delivery and family confirmation."],

  /* My giving */
  "mine.title": ["تبرعاتي", "My giving"],
  "mine.lead": ["كل تعهّد أنشأته من هذا الجهاز، مع حالته الحالية.", "Every pledge made from this device, with its current status."],
  "mine.empty": ["لا توجد تعهدات بعد", "No pledges yet"],
  "mine.emptyText": ["عندما تؤكد تعهداً لأحد الحالات، سيظهر هنا مع رمزه.", "Once you pledge to a case it appears here with its code."],
  "mine.browse": ["تصفّح الأسر", "Browse families"],
  "mine.clear": ["حذف السجل من هذا الجهاز", "Clear this device's record"],
  "mine.cleared": ["تم حذف السجل المحلي", "Local record cleared"],

  /* Statuses */
  "status.received": ["مستلم", "Received"],
  "status.verified": ["تم التحقق", "Verified"],
  "status.procured": ["قيد التجهيز", "Preparing"],
  "status.delivered": ["تم التسليم", "Delivered"],
  "status.confirmed": ["مؤكد من الأسرة", "Family confirmed"],
  "status.active": ["جارٍ الآن", "In progress"],
  "status.pending": ["بانتظار", "Pending"],
  "status.done": ["تم", "Done"],

  /* Regions */
  "region.gaza": ["غزة", "Gaza"],
  "region.jabalia": ["جباليا", "Jabalia"],
  "region.khanyounis": ["خان يونس", "Khan Younis"],
  "region.rafah": ["رفح", "Rafah"],
  "region.deirbalah": ["دير البلح", "Deir al-Balah"],
  "region.beitlahia": ["بيت لاهيا", "Beit Lahia"],
  "region.ramallah": ["رام الله", "Ramallah"],
  "region.hebron": ["الخليل", "Hebron"],

  /* Categories */
  "cat.food": ["غذاء", "Food"],
  "cat.medical": ["علاج", "Medical"],
  "cat.shelter": ["إيواء", "Shelter"],
  "cat.water": ["مياه", "Water"],
  "cat.education": ["تعليم", "Education"],
  "cat.winter": ["شتاء", "Winter"],

  /* Bands */
  "band.critical": ["أولوية قصوى", "Critical need"],
  "band.high": ["أولوية مرتفعة", "High need"],
  "band.medium": ["أولوية متوسطة", "Moderate need"],

  /* Footer */
  "footer.about": ["عن المنظومة", "About"],
  "footer.note": [
    "عَد ل منظومة مستقلة لتنسيق المساعدات بين المؤسسات الإنسانية. هذه نسخة تجريبية لأغراض العرض، وكل الأسماء والأرقام فيها وهمية.",
    "ADL is an independent platform coordinating aid between humanitarian organisations. This is a demo build for presentation; all names and figures are synthetic.",
  ],
  "footer.links": ["روابط", "Links"],
  "footer.trust": ["التزاماتنا", "Our commitments"],
  "footer.trust1": ["لا بيانات شخصية للأسرة على البوابة", "No personal family data on the portal"],
  "footer.trust2": ["سجل تسليم ببصمة رقمية", "Delivery record with a digital fingerprint"],
  "footer.trust3": ["قرار الدمج والاستبعاد يبقى بشرياً", "Merging and exclusion stay human decisions"],
  "footer.legal": ["منظومة عَد ل · نسخة تجريبية", "ADL platform · demo build"],
  "footer.demoNote": ["لا تُدخل معلومات حقيقية", "Do not enter real information"],

  /* Partners */
  "partners.eyebrow": ["للمؤسسات الشريكة", "For partner organisations"],
  "partners.title": ["البوابة العامة للمتبرعين، ونظام العمليات للمؤسسات.", "A public portal for donors, an operations system for partners."],
  "partners.lead": [
    "المتبرع يرى هنا حالات موثّقة ويختار أسرته ويتابع وصول تبرعه. فريق العمل داخل المؤسسات الشريكة يعمل على نظام العمليات: استقبال الحالات، الزيارات الميدانية، مطابقة التعهدات، وتوثيق التسليم.",
    "Donors see verified cases here, choose a family and follow their gift. Partner teams work in the operations system: intake, field visits, pledge matching and delivery evidence.",
  ],
  "partners.existing": ["مؤسسة شريكة بالفعل", "Already a partner"],
  "partners.existingText": [
    "الدخول إلى نظام العمليات بالحساب الذي أنشأه فريق عَد ل لمؤسستك. إن نسيت كلمة المرور، تواصل مع منسّق الشراكة.",
    "Sign in to the operations system with the account the ADL team created for your organisation. If you lost your password, contact your partnership coordinator.",
  ],
  "partners.signIn": ["الدخول إلى نظام العمليات", "Open the operations system"],
  "partners.signInNote": ["يفتح في نافذة جديدة", "Opens in a new tab"],
  "partners.join": ["مؤسسة جديدة", "New organisation"],
  "partners.joinText": [
    "نبدأ بمؤسسة واحدة في كل منطقة، لنضمن أن كل حالة على البوابة مرّت بزيارة ميدانية حقيقية. الانضمام يبدأ بجلسة تعريفية ثم اتفاقية تنسيق.",
    "We start with one partner per district, so every case on the portal has had a real field visit. Onboarding starts with an intro session, then a coordination agreement.",
  ],
  "partners.joinStep1": ["جلسة تعريفية (45 دقيقة) مع فريق عَد ل", "A 45-minute intro session with the ADL team"],
  "partners.joinStep2": ["مراجعة ملف الشراكة ونطاق العمل", "Review the partnership file and scope"],
  "partners.joinStep3": ["تدريب فريق الميدان على إدخال الحالات", "Field-team training on case intake"],
  "partners.brief": ["ملف الشراكة (صفحة واحدة)", "Partnership brief (one page)"],
  "partners.briefText": ["المشكلة، الحل، آلية وصول التبرع، ونموذج الشراكة على صفحة واحدة.", "The problem, the solution, how money reaches the family, and the partnership model on one page."],
  "partners.briefCta": ["تحميل الملف", "Download the brief"],
  "partners.contact": ["للتواصل والانضمام", "To get in touch"],
  "partners.contactText": [
    "أرسل اسم المؤسسة والمنطقة التي تعمل فيها، وسنعود إليك خلال ثلاثة أيام عمل.",
    "Send your organisation's name and the district you work in; we reply within three working days.",
  ],
  "partners.back": ["العودة إلى بوابة المتبرعين", "Back to the donor portal"],
  "partners.backShort": ["بوابة المتبرعين", "Donor portal"],

  /* Misc */
  "state.loading": ["جارٍ التحميل…", "Loading…"],
  "state.error": ["تعذّر تحميل البيانات. حدّث الصفحة.", "Could not load the data. Please refresh."],
  "state.notFound": ["الحالة غير موجودة", "Case not found"],
  "state.notFoundText": ["قد تكون الحالة أُغلقت أو تغيّر رمزها. تصفّح الأسر المتاحة.", "The case may have closed or its reference changed. Browse the available families."],
};

const LANG_KEY = "adl.portal.lang";
let lang = localStorage.getItem(LANG_KEY) || "ar";
const listeners = new Set();

export const getLang = () => lang;
export const dir = () => (lang === "ar" ? "rtl" : "ltr");

export function t(key, vars) {
  const entry = DICT[key];
  let text = entry ? entry[lang === "ar" ? 0 : 1] : key;
  if (!text) text = entry ? entry[0] : key;
  if (vars) {
    Object.entries(vars).forEach(([k, v]) => {
      text = text.replaceAll(`{${k}}`, v);
    });
  }
  return text;
}

/** Pick the localised value from a {ar, en} object. */
export const L = (obj) => {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[lang] || obj.ar || "";
};

export function setLang(next) {
  lang = next === "en" ? "en" : "ar";
  localStorage.setItem(LANG_KEY, lang);
  applyDocumentLang();
  listeners.forEach((fn) => fn(lang));
}

export function toggleLang() {
  setLang(lang === "ar" ? "en" : "ar");
}

export function onLangChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function applyDocumentLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = dir();
}
