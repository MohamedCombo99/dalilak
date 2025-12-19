# ✅ Deployment Checklist - قائمة التحقق قبل النشر

استخدم هذه القائمة للتأكد من أن كل شيء جاهز قبل النشر على Railway.

## 📋 قبل البدء

- [ ] لدي حساب على [Google Cloud Console](https://console.cloud.google.com/)
- [ ] لدي حساب على [Railway.app](https://railway.app)
- [ ] لدي حساب على [GitHub](https://github.com)

---

## 🔑 إعداد Google Maps API

- [ ] أنشأت مشروع جديد على Google Cloud
- [ ] فعّلت **Maps JavaScript API**
- [ ] أنشأت **API Key**
- [ ] نسخت المفتاح وحفظته في مكان آمن
- [ ] (اختياري) قيدت المفتاح لأمان أفضل

---

## 💻 التشغيل المحلي

- [ ] ثبّتت المكتبات: `npm install`
- [ ] أضفت المفتاح في `.env.local`:
  ```
  VITE_API_KEY=AIzaSy...
  ```
- [ ] شغّلت المشروع: `npm run dev`
- [ ] فتحت http://localhost:3000
- [ ] **الخريطة تظهر بشكل صحيح** ✅
- [ ] لا توجد أخطاء في Console (F12)
- [ ] جربت إضافة عقار (بعد تسجيل الدخول كـ admin)
- [ ] جربت الفلاتر والبحث

---

## 📤 رفع على GitHub

- [ ] أنشأت repository جديد على GitHub
- [ ] رفعت المشروع:
  ```bash
  git init
  git add .
  git commit -m "Initial commit"
  git remote add origin https://github.com/YOUR_USERNAME/your-repo.git
  git push -u origin main
  ```
- [ ] تأكدت من أن ملف `.env.local` **لم يُرفع** (يجب أن يكون في .gitignore)

---

## 🚂 النشر على Railway

- [ ] سجلت الدخول على Railway.app
- [ ] أنشأت مشروع جديد
- [ ] ربطت GitHub repository
- [ ] **أضفت المتغيرات البيئية:**
  - `VITE_API_KEY` = المفتاح الخاص بك
- [ ] انتظرت انتهاء البناء (Build)
- [ ] أنشأت Domain على Railway (Generate Domain)
- [ ] فتحت الرابط المباشر

---

## ✅ التحقق النهائي (على Railway)

- [ ] الصفحة تفتح بدون أخطاء
- [ ] **الخريطة تظهر** ✅
- [ ] الفلاتر تعمل
- [ ] يمكن تسجيل الدخول كـ admin
- [ ] يمكن إضافة عقارات
- [ ] الموقع يعمل على الموبايل
- [ ] لا توجد أخطاء في Console

---

## 🎉 بعد النشر

- [ ] حفظت رابط المشروع المباشر
- [ ] (اختياري) شاركت المشروع مع الآخرين
- [ ] (اختياري) قيدت Google Maps API Key بـ domain Railway
- [ ] (اختياري) أضفت domain مخصص

---

## 🐛 إذا واجهت مشاكل

| المشكلة | الحل |
|---------|------|
| الخريطة لا تعمل محلياً | راجع `FIX_MAP.md` |
| الخريطة لا تعمل على Railway | تأكد من إضافة `VITE_API_KEY` في Railway Variables |
| Build فشل | تحقق من Build Logs على Railway |
| InvalidKeyMapError | تأكد من تفعيل Maps JavaScript API |

---

## 📚 ملفات المساعدة

- `QUICK_START.md` - بدء سريع
- `FIX_MAP.md` - حل مشاكل الخريطة
- `SETUP_GOOGLE_MAPS.md` - دليل Google Maps مفصل
- `RAILWAY_DEPLOY.md` - دليل النشر الكامل على Railway
- `README.md` - معلومات عامة عن المشروع

---

✅ **عند اكتمال جميع النقاط: مبروك! مشروعك Live الآن!** 🎉
