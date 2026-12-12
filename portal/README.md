# عَد ل — بوابة المتبرع

واجهة عامة بلا تسجيل دخول: أسر تنتظر، ملف الحالة، تعهّد، تتبّع حتى تأكيد الأسرة، وصفحة "تبرعاتي".

**بدون أدوات بناء وبدون اعتماديات.** HTML + CSS + ES Modules فقط، وتُخدَم كملفات ثابتة.

## النسخة المنشورة

- البوابة: https://nour2005-11.github.io/Adel/portal/
- نظام العمليات (النسخة القديمة، كما هي): https://nour2005-11.github.io/Adel/

النشر يتم من فرع `portal-pages` (نسخة من `main` + مجلد `portal/`). بعد أي تعديل:

```bash
./scripts/publish-portal.sh
```

## التشغيل

```bash
cd portal
python3 -m http.server 4173
# http://localhost:4173
```

## البنية

```
portal/
├── index.html            الأسر المنتظرة
├── case.html             ملف الحالة + لوحة التعهّد
├── track.html            تتبّع تعهّد برمزه
├── my-giving.html        تعهدات هذا الجهاز
└── assets/
    ├── css/portal-tokens.css   هوية مؤسسية (ألوان، خطوط، مسافات)
    ├── css/portal.css          التخطيط والمكوّنات (متجاوب، RTL/LTR)
    └── js/
        ├── main.js        تشغيل الصفحة حسب data-page
        ├── chrome.js      الترويسة والتذييل المشتركان
        ├── i18n.js        القاموس العربي/الإنجليزي وتبديل اللغة
        ├── icons.js       أيقونات SVG مضمّنة
        ├── core.js        أدوات صغيرة (تنسيق مبالغ وتواريخ، esc)
        ├── data.js        مصدر البيانات (نقطة الاستبدال بالـ API)
        └── pages/         home.js · case.js · track.js · mine.js
```

## مصدر البيانات

كل الصفحات تقرأ من `source` في `assets/js/data.js`:

```js
source.listCases({ region, category, q, sort })
source.getCase(id)
source.createPledge({ caseId, amount, method, contact, anonymous })
source.getTracking(code)
source.myPledges()
```

مصدر البيانات يُحدَّد من ملف واحد: `assets/js/config.js`.

```js
window.ADL_PORTAL_API = "";                                      // بيانات تجريبية
window.ADL_PORTAL_API = "https://api.example.org/api/v1";        // بيانات حيّة
```

- **فارغ:** البوابة تعمل على الحالات التجريبية الثمانية وتخزّن التعهدات في `localStorage`.
- **معيّن:** كل قراءة تذهب إلى `/portal/cases` و`/portal/cases/{id}` و`/portal/tracking/{code}`، والتعهّد يُسجَّل عبر `POST /portal/pledges`. العقد الكامل في [docs/donor-portal](../docs/donor-portal/README.md).
- **الاحتياط:** إذا لم يستجب الـ API خلال 8 ثوانٍ، تعرض الصفحة البيانات التجريبية بدل صفحة فارغة.
- **التحديث:** قائمة الحالات تُحفظ في `sessionStorage` لمدة 60 ثانية فقط؛ الحالة المنشورة تظهر للمتبرع خلال دقيقة من نشرها (status = published) دون أي نشر جديد للبوابة.

لا يوجد ملفات تبني ولا خطوة نشر للواجهة: تعديل `config.js` هو كل التغيير المطلوب لتحويل البوابة من عرض تجريبي إلى بوابة متصلة بالباك إند.

## رموز التتبّع التجريبية

- `ADL-7K2M` — تعهّد مكتمل مع إثبات تسليم وتأكيد الأسرة
- `ADL-3P9Q` — تعهّد قيد التجهيز

## الهوية

"رسمية مؤسسية": كحلي `#0B2A4A` وأخضر مؤسسي `#0E5C4A` على أسطح بيضاء، حدود رفيعة بدل الظلال، زوايا 4–8 بكسل، خط IBM Plex Sans Arabic بوزنين فقط. لا تُستخدم أي دلالة توحي بأن المنظومة جهة حكومية.

## ميزانية الأداء (مقاسة محلياً: 4× بطء معالج + 1.6 ميغابت/ث)

| المؤشر | القياس | الحد |
|---|---|---|
| LCP | 1.8 ثانية | 2.5 ثانية |
| CLS | 0.016 | 0.05 |
| الطلبات | 12 | 15 |
| المنقول | 110 كيلوبايت | — |
| JS + CSS بعد الضغط | ~32 كيلوبايت | 130 كيلوبايت |
