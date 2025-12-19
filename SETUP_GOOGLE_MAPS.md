# إعداد Google Maps API Key

## المشكلة
الخريطة لا تعمل لأن **Google Maps API Key** غير موجود أو غير صحيح.

## الحل

### الخطوة 1: الحصول على Google Maps API Key

1. اذهب إلى [Google Cloud Console](https://console.cloud.google.com/)
2. قم بإنشاء مشروع جديد أو اختر مشروع موجود
3. فعّل الـ API التالية:
   - **Maps JavaScript API**
   - **Places API** (اختياري)
4. انتقل إلى **Credentials** → **Create Credentials** → **API Key**
5. انسخ الـ API Key الذي تم إنشاؤه

### الخطوة 2: إضافة المفتاح للمشروع

1. في المجلد الرئيسي للمشروع، قم بإنشاء ملف باسم `.env.local` (إذا لم يكن موجوداً)
2. افتح الملف وأضف السطر التالي:

```
VITE_API_KEY=AIza....... (ضع المفتاح الخاص بك هنا)
```

**مثال:**
```
VITE_API_KEY=AIzaSyDXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

### الخطوة 3: إعادة تشغيل الخادم

بعد إضافة المفتاح، يجب إعادة تشغيل خادم التطوير:

```powershell
# أوقف الخادم الحالي بالضغط على Ctrl+C
# ثم شغّله مرة أخرى
npm run dev
```

## ملاحظات مهمة

- ✅ تأكد من أن اسم الملف هو `.env.local` (يبدأ بنقطة)
- ✅ تأكد من أن المتغير يبدأ بـ `VITE_` (هذا مطلوب في Vite)
- ✅ لا تضع مسافات قبل أو بعد علامة `=`
- ⚠️ **لا تشارك هذا المفتاح علناً** (الملف `.env.local` مستثنى من Git تلقائياً)

## التحقق من التثبيت

افتح **Console** في المتصفح (F12):
- إذا رأيت "Google Maps API Key is missing" → المفتاح غير موجود
- إذا رأيت "InvalidKeyMapError" → المفتاح غير صحيح أو لم يتم تفعيل Maps JavaScript API
- إذا ظهرت الخريطة → تم! ✅
