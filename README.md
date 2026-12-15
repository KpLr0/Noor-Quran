# نور القرآن | Noor Quran

تطبيق قرآن عربي للقراءة والتدرب على التلاوة. مشروع الهاتف موجود في `quran-app/` ويستخدم Capacitor.

## تنزيل التطبيق

- [تنزيل APK للأندرويد من GitHub Actions](https://github.com/KpLr0/Noor-Quran/actions/runs/49569056840) — افتح **Artifacts** ونزّل `noor-quran-android-apk`، ثم فك الضغط وثبّت ملف APK.
- [تشغيل بناء Android يدويًا](https://github.com/KpLr0/Noor-Quran/actions/workflows/quran-android.yml)
- [تشغيل بناء iOS يدويًا](https://github.com/KpLr0/Noor-Quran/actions/workflows/quran-ios.yml)

ملف iOS الناتج دون شهادة Apple يكون IPA غير موقّع، ولا يمكن تثبيته على iPhone حتى يُوقّع. يوفر سير البناء خيارًا للبناء الموقّع عند إعداد أسرار Apple المطلوبة في إعدادات المستودع.

## الميزات

- واجهة قراءة عربية واتجاه كتابة من اليمين إلى اليسار.
- إعدادات للغة والمظهر وحجم الخط والقارئ.
- وضع تدريب على الحفظ يخفي الآيات، ويستخدم الميكروفون والتعرف على الكلام لإظهار الآية عند مطابقة القراءة.
- تمييز مواضع الاختلاف في التعرف على الكلام؛ هذه الميزة لا تصادق على أحكام التجويد.

## بناء Android محليًا

من مجلد `quran-app/`:

```sh
npm install
npm run build
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

ستجد APK التجريبي في `android/app/build/outputs/apk/debug/app-debug.apk`.

## ملفات المشروع

- واجهة التطبيق: `quran-app/index.html`, `quran-app/style.css`, `quran-app/app.js`
- إعداد Capacitor والهوية: `quran-app/capacitor.config.json`, `quran-app/manifest.json`, `quran-app/assets/`
- سير بناء Android وiOS: `.github/workflows/`
