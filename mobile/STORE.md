# خطة نشر Pipetica في Google Play و App Store

النسخة الجاهزة: **3.9.6**. هذي الأشياء جاهزة في المستودع:

- **رقم الإصدار:** يتحدث تلقائياً من الموقع. في الأندرويد versionCode صار 30906، وفي iOS البلد نمبر 30906.
- **ملف AAB لـ Google Play:** ينبني موقّع لما تضيف مفتاح الرفع (الخطوة 3). ينحط مع كل إصدار في صفحة Releases، وتقدر ترسله لـ Play تلقائياً إذا تبي.
- **الرفع على TestFlight من GitHub:** ما تحتاج ماك ولا Xcode، تحتاج بس مفاتيح App Store Connect (الخطوة 8).
- **صفحة الخصوصية:** https://mjmyam.github.io/pipetica/privacy.html. التطبيق ما يجمع أي بيانات.
- **صور ونصوص المتجر:** كلها في مجلد `mobile/store/`. فيها الأيقونات، وصورة الواجهة لـ Play، وصور شاشة للجوال والآيفون والآيباد، والوصف بالعربي والإنجليزي (`store/listing.md`).

معرّف التطبيق في المتجرين هو `io.github.mjmyam.borewall`. **لا تغيّره بعد أول رفع**، لأنه الهوية الثابتة للتطبيق.

---

## المرحلة 1: Google Play

### 1) سوّ حساب مطوّر
1. ادخل https://play.google.com/console وسجّل حساب مطوّر برسوم **25$** تدفعها مرة وحدة.
2. اختار نوع الحساب:
   - **شخصي (Personal):** أسهل، تحتاج بس الهوية.
   - **منظمة (Organization):** تحتاج رقم D-U-N-S للشركة، بس يعفيك من شرط الـ 12 مختبر (الخطوة 6).
3. كمّل التحقق من الهوية ورقم التلفون. ممكن ياخذ من يوم لكم يوم.

### 2) سوّ التطبيق في الكونسول
Create app، بعدين:
- الاسم: `Pipetica: Pipe Reference`
- اللغة الافتراضية: English
- النوع: App
- مجاني: Free
- وافق على الإقرارات.

### 3) مفتاح الرفع (Upload key)، تسويه مرة وحدة بس
هذا المفتاح هو اللي يثبت إن التحديثات منك. **احتفظ بنسخة منه في مكانين** (مثلاً فلاشة و Google Drive خاص فيك)، ولا ترسله لأحد.

تحتاج `keytool`. يجي مع Android Studio أو مع أي JDK (مثلاً Temurin 21).

**ويندوز (PowerShell):**
```powershell
keytool -genkeypair -keystore pipetica-upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000
[Convert]::ToBase64String([IO.File]::ReadAllBytes("pipetica-upload.jks")) | Set-Clipboard
```

**ماك أو لينكس:**
```sh
keytool -genkeypair -keystore pipetica-upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000
base64 -i pipetica-upload.jks | pbcopy      # في لينكس: base64 -w0 pipetica-upload.jks
```

بعدين افتح GitHub ← المستودع ← **Settings ← Secrets and variables ← Actions ← New repository secret**، وأضف هذي الأربعة:

| الاسم | القيمة |
|---|---|
| `ANDROID_UPLOAD_KEYSTORE_B64` | النص اللي نسخته (base64 للملف) |
| `ANDROID_UPLOAD_KEYSTORE_PASSWORD` | كلمة سر الملف اللي كتبتها في keytool |
| `ANDROID_UPLOAD_KEY_ALIAS` | `upload` |
| `ANDROID_UPLOAD_KEY_PASSWORD` | كلمة سر المفتاح (عادة نفس كلمة سر الملف) |

### 4) طلّع ملف AAB موقّع
- بعد ما تضيف الأسرار: Actions ← **Mobile apps** ← **Run workflow** على `main`.
- بعد ما يخلص، بتلقى `Pipetica-3.9.6.aab` في صفحة إصدار android-v3.9.6.
- كل إصدار جديد بيطلع معاه ملف AAB موقّع تلقائياً.

### 5) عبّي صفحة المتجر والنماذج
- **Main store listing:** انسخ الاسم والوصف القصير والطويل من `store/listing.md`، وارفع:
  - `store/android/app-icon-512.png`
  - `store/android/feature-graphic-1024x500.png`
  - صور `store/android/phone/`
  - وأضف اللغة العربية كترجمة ثانية.
- **App content:**
  - Privacy policy: الرابط فوق.
  - Ads: لا.
  - App access: كل شي مفتوح بدون تسجيل.
  - Content rating: عبّي الاستبيان (أداة مرجعية، ما فيها عنف ولا محتوى من المستخدمين)، والنتيجة Everyone.
  - Target audience: 18 وفوق.
  - **Data safety:** No data collected، No data shared.
  - Government app: لا. Financial features: لا. Health: لا.
- **Category:** Tools، والإيميل اللي يتواصلون معك عليه.

### 6) الاختبار المغلق (للحساب الشخصي الجديد)
جوجل تشترط على الحسابات الشخصية الجديدة **اختبار مغلق مع 12 شخص على الأقل لمدة 14 يوم متواصلة** قبل ما تقدر تنشر للكل:
1. Testing ← **Closed testing** ← Create track، وارفع ملف الـ AAB.
2. حط إيميلات 12 شخص أو أكثر (زملاء الشغل يمشون)، وأرسلهم رابط الاشتراك. لازم كل واحد يثبت التطبيق من Play ويخليه 14 يوم.
3. بعد الـ 14 يوم اضغط **Apply for production** وجاوب على الأسئلة: وش سويت في الاختبار، ومين جمهورك.

إذا الحساب حساب منظمة تقدر تنشر على طول بدون هالخطوة.

### 7) النشر
1. Production ← Create release ← ارفع الـ AAB.
2. ملاحظات الإصدار عربي وإنجليزي.
3. Review ← Start rollout. المراجعة عادة تاخذ من يوم لـ 7 أيام.

**بعد النشر (اختياري):** تقدر تخلي GitHub يرسل كل نسخة جديدة لـ Play تلقائياً:
1. في Google Cloud سوّ Service account.
2. في Play Console ← Users and permissions، عطه صلاحية Release.
3. حط ملف الـ JSON حقه كسر باسم `PLAY_SERVICE_ACCOUNT_JSON`.

بعدها كل دمج على main بيرسل الـ AAB لـ Internal testing كمسودة (draft)، وأنت تنقله للـ Production بضغطة.

> **انتبه:** النسخة اللي من Play موقعة بمفتاح غير مفتاح ملف APK اللي ننزله من GitHub. اللي عنده الـ APK القديم لازم يحذفه مرة وحدة قبل ما يثبت من Play. بعدها يجيه التحديث من Play على طول.

---

## المرحلة 2: App Store

### 8) سوّ حساب Apple Developer ومفتاح API
1. سجّل في https://developer.apple.com/programs/ برسوم **99$ بالسنة**. تقدر تسجل فرد بالـ Apple ID حقك، أو منظمة برقم D-U-N-S. التفعيل ياخذ من يوم لكم يوم.
2. خذ **Team ID** من developer.apple.com ← Membership.
3. في App Store Connect روح **Users and Access ← Integrations ← App Store Connect API**، وسوّ مفتاح (Team key) بصلاحية **Admin**. الـ Admin لازم عشان GitHub يقدر يسوي شهادة التوقيع بنفسه.
4. نزّل ملف `AuthKey_XXXX.p8`. **ينزل مرة وحدة بس**، فاحفظه.
5. خذ **Key ID** و **Issuer ID**.
6. حطهم أسرار في GitHub بنفس الطريقة اللي فوق:

| الاسم | القيمة |
|---|---|
| `APPLE_TEAM_ID` | الـ Team ID (عشرة حروف) |
| `ASC_KEY_ID` | الـ Key ID |
| `ASC_ISSUER_ID` | الـ Issuer ID |
| `ASC_KEY_P8` | محتوى ملف ‎.p8 كامل، من سطر BEGIN لين سطر END |

### 9) سوّ التطبيق في App Store Connect
1. روح Apps ← **+ New App**:
   - Platform: iOS
   - Name: `Pipetica: Pipe Reference`. إذا الاسم مأخوذ جرب `Pipetica Piping`.
   - Primary language: English
   - Bundle ID: `io.github.mjmyam.borewall`. إذا ما طلع في القائمة سجله أول من developer.apple.com ← Identifiers.
   - SKU: `pipetica`
2. **App Information:**
   - Category: Reference، والثانية Utilities.
   - Privacy Policy URL: الرابط فوق.
   - Age rating: 4+.
3. **App Privacy:** Data Not Collected.
4. **Pricing:** Free.

### 10) ارفع على TestFlight من GitHub
1. روح Actions ← **Mobile apps** ← **Run workflow**. لما يلقى أسرار Apple بيأرشف التطبيق ويوقعه ويرفعه على TestFlight.
2. بعد ربع ساعة لين ساعة تطلع النسخة في App Store Connect ← TestFlight.
3. جربها على جوالك من تطبيق TestFlight. تقدر تضيف لين 100 شخص من فريقك بدون مراجعة.

### 11) قدّم للمراجعة
1. في صفحة النسخة 3.9.6 حط:
   - النصوص من `store/listing.md`: Subtitle و Promotional text و Description و Keywords.
   - الصور:
     - `store/ios/iphone-6.9/` (لازم)
     - `store/ios/ipad-13/` (لازم لأن التطبيق يشتغل على الآيباد)
   - Support URL.
2. اختار البلد (Build) اللي رفعته، وفي **App Review Information** اكتب ملاحظة للمراجع:
   > Pipetica is an offline engineering reference and calculator for piping (pipe schedules, ASME B31.3 pressure, flanges in 3D, hot-tap procedure, coatings, pipe liners, a supplier directory). It has no login and collects no data. All content is bundled in the app and works without a network.
3. اضغط Submit for Review. المراجعة عادة تاخذ من يوم ليومين.

> **خطر رفض محتمل (Guideline 4.2):** أبل أحياناً ترفض التطبيقات اللي تعتبرها "موقع داخل تطبيق". اللي يقوي موقفنا:
> - التطبيق يشتغل كامل بدون إنترنت.
> - فيه حسابات وأدوات تفاعلية وثري دي.
> - يصدّر CSV ويشارك من شيت الجوال.
>
> إذا رفضوه، نرد عليهم بهالنقاط. ونقدر نضيف ميزات iOS زيادة، مثل حفظ المشاريع في Files أو ويدجت، ونعيد التقديم.

---

## المرحلة 3: بعد النشر

- **أي تحديث:** نرفع رقم الإصدار في الموقع (`appVer`) وندمج.
  - الأندرويد: يطلع الـ AAB تلقائياً، وإذا ضفت مفتاح الـ Service account ينرسل لـ Play بعد.
  - الآيفون: تشغّل **Run workflow** فيترفع على TestFlight، وبعدين تقدّمه من App Store Connect.
- **صفحة الموقع:** نحط فيها روابط المتجرين بدال رابط تنزيل الـ APK.
- **رابط الـ APK:** يظل شغال للي ما عنده Play.
- **ملف المفتاح وملف ‎.p8:** احفظهم في مكان آمن. إذا ضاع مفتاح الرفع تقدر تطلب من جوجل تغييره، بس ياخذ وقت.

## الملخص والتكلفة

| الخطوة | المسؤول | الوقت | التكلفة |
|---|---|---|---|
| حساب Play | أنت | يوم لكم يوم | 25$ مرة وحدة |
| مفتاح الرفع والأسرار | أنت (10 دقايق) | | |
| الاختبار المغلق (حساب شخصي) | أنت و12 مختبر | 14 يوم | |
| مراجعة Play | جوجل | يوم لـ 7 أيام | |
| حساب Apple | أنت | يوم لكم يوم | 99$ بالسنة |
| مفتاح API والتطبيق في App Store Connect | أنت (15 دقيقة) | | |
| رفع TestFlight | GitHub تلقائي | ساعة | |
| مراجعة أبل | أبل | يوم ليومين | |
