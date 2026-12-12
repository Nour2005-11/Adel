# بوابة المتبرع — دليل التنفيذ

> آخر تحديث: 12 كانون الأول 2026 · الحالة: الواجهة تعمل على بيانات تجريبية، والـ API جاهز وغير مفعّل.

## 1. الفكرة

المتبرع لا يحتاج حساباً ولا وسيطاً: يفتح البوابة، يرى الأسر التي زارها فريق ميداني من مؤسسة شريكة، يختار من يقف معه، ويرى ما وصل إليه فعلاً — لا مجرد إيصال.

| المبدأ | كيف يظهر في المنتج |
|---|---|
| المتبرع يختار | قائمة حالات موثّقة، تصفية بالمنطقة ونوع الحاجة ودرجة الأولوية |
| الكرامة أولاً | أسماء مستعارة، لا صور أشخاص، لا مواقع دقيقة، لا هواتف |
| الوصول قابل للإثبات | خمس مراحل مسجّلة بالاسم والوقت، مع إثبات تسليم وبصمة رقمية |
| القرار بشري | لا دمج ولا استبعاد تلقائي؛ المؤسسة الشريكة تراجع كل حالة |
| لا اقتطاع من التبرع | المنظومة لا تأخذ نسبة من أي تبرع |

## 2. الصفحات

| المسار | الوظيفة |
|---|---|
| `/portal/index.html` | الأسر المنتظرة: بحث، تصفية، ترتيب، بطاقات مع نسبة التمويل |
| `/portal/case.html?id=…` | ملف الحالة: القصة، جدول الاحتياج، أسباب الأولوية، التحقق الميداني، لوحة التعهّد |
| `/portal/track.html?code=…` | التتبّع: ملخص التعهّد، مسار المراحل الخمس، إثبات التسليم |
| `/portal/my-giving.html` | التعهّدات التي أنشأها هذا الجهاز، مع رموزها |

البيانات كلها تمر عبر دالة واحدة في `portal/assets/js/data.js` (`source.listCases / getCase / createPledge / getTracking / myPledges`). استبدال هذه الدوال بنداءات `fetch` هو كل ما يلزم للانتقال إلى الـ API.

## 3. عقد الـ API

كل الاستجابات بصيغة `{ data, meta, error }` كما في بقية المنظومة.

### `GET /api/v1/portal/cases`

| المعامل | القيم | الافتراضي |
|---|---|---|
| `region` | معرّف منطقة | الكل |
| `category` | `food` `medical` `shelter` `water` `education` `winter` | الكل |
| `q` | بحث في العنوان أو رمز الحالة | — |
| `sort` | `need` `gap` `urgent` | `need` |
| `page` / `pageSize` | 1 / 12 (حد أقصى 50) | — |

```json
{
  "data": [{
    "id": "DC-482193",
    "region": "gaza",
    "category": "food",
    "alias": "أم محمد",
    "familySize": 7,
    "children": 4,
    "headline": { "ar": "…", "en": "…" },
    "summary": { "ar": "…", "en": "…" },
    "score": 93,
    "band": "critical",
    "target": 1284,
    "raised": 812,
    "progress": 63,
    "daysLeft": 9,
    "deliveryMode": "inkind",
    "verifiedBy": "الهلال الأحمر الفلسطيني",
    "lastVisitAt": "2026-12-04T00:00:00+02:00",
    "updatedAt": "2026-12-11T00:00:00+02:00"
  }],
  "meta": { "total": 8, "page": 1, "pageSize": 12, "lastPage": 1, "totals": { "cases": 8, "raised": 8017 } },
  "error": null
}
```

### `GET /api/v1/portal/cases/{id}`

نفس الحقول، مع إضافة `story`, `factors`, `needs` (كلها بصيغة `{ar, en}`).

### `POST /api/v1/portal/pledges`

```json
{ "caseId": "DC-482193", "amount": 100, "method": "cash", "contact": "name@example.com", "anonymous": true }
```

```json
{ "data": { "code": "7K2M9QRT", "amount": 100, "currency": "ILS", "status": "received" }, "meta": {}, "error": null }
```

قواعد التحقق:

- `amount` بين 1 و100,000، ويُقصّ إلى المتبقي على الحالة.
- `contact` يُخزَّن كـ HMAC‑SHA256 فقط، لا نص صريح.
- `caseId` يجب أن يكون منشوراً؛ التحديث داخل معاملة مع `lockForUpdate` لمنع تجاوز الهدف.
- التعهّد ليس دفعة: يبقى في حالة `received` حتى تأتي بوابة الدفع.

### `GET /api/v1/portal/tracking/{code}`

```json
{
  "data": {
    "code": "7K2M9QRT",
    "case": { "id": "DC-482193", "headline": { "ar": "…", "en": "…" }, "regionId": "gaza" },
    "amount": 100,
    "currency": "ILS",
    "createdAt": "2026-12-09T20:15:00+02:00",
    "stages": [
      { "key": "received", "status": "done", "at": "…", "by": { "ar": "منظومة عَد ل", "en": "ADL platform" }, "note": { "ar": "…", "en": "…" } },
      { "key": "verified", "status": "done", "at": "…", "by": { "ar": "الهلال الأحمر — غزة", "en": "PRCS — Gaza" }, "note": null },
      { "key": "procured", "status": "active", "at": "…", "by": null, "note": null },
      { "key": "delivered", "status": "pending", "at": null, "by": null, "note": null },
      { "key": "confirmed", "status": "pending", "at": null, "by": null, "note": null }
    ],
    "proof": {
      "photoHash": "ph_9f31c4e8",
      "receiptHash": "0x7be2a91d4c81f0a2",
      "officer": { "ar": "ريم صالح", "en": "Reem Saleh" },
      "gps": { "ar": "خان يونس — مربع 7", "en": "Khan Younis — block 7" },
      "signatureAt": "2026-11-25",
      "amountSpent": 780,
      "items": [{ "item": { "ar": "بطارية احتياطية", "en": "Backup battery" }, "qty": 1, "price": 690 }]
    }
  },
  "meta": {},
  "error": null
}
```

## 4. تفعيل الباك إند

**الحالة الآن: مفعّل ومُختبَر.** المسارات مسجّلة في `bootstrap/app.php`، والجداول مُنشأة، والحالات الثماني موجودة كبيانات حقيقية في قاعدة البيانات، والتعهّد والتتبّع يمرّان عبر الـ API.

### تشغيل نسخة كاملة في خمس دقائق

```bash
cd backend
composer install --no-dev
cp .env.example .env && php artisan key:generate
# اجعل قاعدة البيانات sqlite محلياً (أسرع للعرض):
#   DB_CONNECTION=sqlite
#   DB_DATABASE=/absolute/path/backend/database/database.sqlite
touch database/database.sqlite
php artisan migrate --force
php artisan db:seed --class=PortalDemoSeeder --force   # الحالات الثماني + رمزَي التتبّع
php artisan serve --host=0.0.0.0 --port=8080
```

ثم افتح البوابة مع عنوان الـ API، بلا إعادة بناء وبلا تعديل ملفات:

```
http://localhost:4173/index.html?api=http://localhost:8080/api/v1
```

`?api=` يتجاوز `config.js` مؤقتاً، فالعرض على مؤسسة معيّنة يمكن أن يستخدم أي خادم API دون لمس الكود.

على الخادم الآخر يجب أن يسمح CORS لأصل البوابة، عبر متغيّر واحد في `.env`:

```
FRONTEND_ORIGINS=https://nour2005-11.github.io,http://localhost:4173
```

### تفاصيل ما تم فعلياً

| البند | النتيجة |
|---|---|
| المسارات | `GET /api/v1/portal/cases`، `/cases/{id}`، `POST /pledges`، `GET /tracking/{code}` |
| الترحيل | `2026_12_12_000000_create_donor_portal_tables` — يعمل على sqlite وMySQL |
| البذر | `PortalDemoSeeder` — 8 حالات منشورة + حالتان متتبّعتان (ADL-7K2M، ADL-3P9Q)، آمن لإعادة التشغيل |
| رمز التعهّد | `ADL-` + 4 خانات (مثال ADL-7K2M)، ويقبل `7k2m` أيضاً عند البحث |
| CORS | عبر `FRONTEND_ORIGINS` |
| الاختبار | Playwright: البوابة تقرأ 8 حالات من الـ API، تعهّد جديد يعطي رمزاً، التتبّع يعرض المراحل من قاعدة البيانات، وحالة أُضيفت حديثاً ظهرت فوراً في «أسر تنتظر» |

### تفعيله على نسخة أخرى من النظام

1. شغّل الترحيل: `php artisan migrate` (يُنشئ `donation_cases`, `donations`, `donation_events`).
2. أضف إلى `bootstrap/app.php` داخل `->withRouting(...)`:

```php
then: function () {
    Route::middleware('api')->prefix('api')->group(base_path('routes/portal.php'));
},
```

3. ضع عنوان الـ API في `portal/assets/js/config.js`:

```js
window.ADL_PORTAL_API = "https://your-api-host/api/v1";
```

   أو في الصفحات: `<meta name="adl-portal-api" content="https://your-api-host/api/v1" />`.

   لا حاجة لأي تعديل آخر — `source` في `data.js` تتحوّل تلقائياً من البيانات التجريبية إلى الـ API، وترتد إلى التجريبية إن فشل الاتصال.

4. اضبط `APP_URL` و`SESSION_DRIVER` وحدود `RateLimiter` حسب الاستضافة، ثم اختبر قبل النشر: حد المعدل، انتحال الرموز، وتجاوز المبلغ عن المتبقي.

### كيف تظهر الحالة الجديدة للمتبرعين

البوابة لا تحتاج نشراً ولا نسخ بيانات. دورة الحياة:

1. الباحث الميداني يسجّل الزيارة، والمؤسسة الشريكة تعتمد الحالة (`status = published`).
2. البوابة تطلب `/portal/cases` عند فتح الصفحة، وبعد دقيقة كحد أقصى من آخر طلب (كاش `sessionStorage` = 60 ثانية).
3. الحالة تظهر في «أسر تنتظر» مرتبة حسب الأولوية، ويُحدَّث عدّاد الأسر والأفراد والأطفال والمبالغ من `meta.totals`.

أي تعديل على مبلغ التعهدات أو حالة التتبّع يظهر بنفس الطريقة عند تحديث الصفحة.

## 5. الأمان — قائمة تحقق خاصة بالبوابة

- [ ] رمز التعهّد 8 خانات من أبجدية بلا أحرف متشابهة (Crockford) — غير قابل للتخمين.
- [ ] رمز خاطئ ورمز غير موجود يعطيان نفس الاستجابة (404) لمنع الاستطلاع.
- [ ] `POST /pledges` بحد 10 طلبات/دقيقة لكل IP، و`GET /tracking` بحد 20.
- [ ] `lockForUpdate` عند تحديث المبلغ المجموع لمنع تجاوز الهدف.
- [ ] لا بيانات شخصية للأسرة في أي استجابة عامة — الاختبار: `grep` لأي حقل اسم/هاتف في الاستجابة.
- [ ] بيانات المتبرع الاختيارية تُخزَّن كـ HMAC فقط.
- [ ] CSP صارمة على صفحات البوابة، ومنع التضمين (`frame-ancestors 'none'`).
- [ ] سجل `donation_events` للإضافة فقط، وبلا بيانات شخصية.

## 6. ما تبقّى على خارطة الطريق

| المرحلة | المحتوى |
|---|---|
| التالية | بوابة دفع (بطاقة/محفظة/تحويل بنكي) مع تسوية تلقائية وإيصال رسمي |
| التالية | إشعارات واتساب/رسائل عند كل مرحلة، وبريد للمتبرع اختياري |
| التالية | لوحة للمؤسسة الشريكة: استلام التعهدات، تسجيل المراحل، رفع الإثبات |
| لاحقاً | PWA للجوال، ثم تطبيق أصلي إن لزم |
| لاحقاً | سجل تبرعات اختياري بحساب (يتيح للأسرة إخفاء اسمها بالكامل) |

## 7. التشغيل محلياً

```bash
cd portal
python3 -m http.server 4173   # أو أي خادم ملفات ثابتة
```

ثم افتح `http://localhost:4173`. لا خطوة بناء، ولا اعتماديات.
