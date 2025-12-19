# خطوات سريعة لحل مشكلة الخريطة

## المشكلة الحالية
الخريطة لا تحمل لأن **Google Maps API Key** غير موجود.

## الحل (خطوتان فقط!)

### 1️⃣ احصل على المفتاح من Google
- اذهب إلى: https://console.cloud.google.com/
- فعّل **Maps JavaScript API**
- أنشئ **API Key**

### 2️⃣ ضع المفتاح في `.env.local`
افتح ملف `.env.local` واستبدل هذا السطر:
```
VITE_API_KEY=YOUR_GOOGLE_MAPS_API_KEY_HERE
```

بالمفتاح الحقيقي الذي حصلت عليه:
```
VITE_API_KEY=AIzaSyDxxxxxxxxxxxxxxxxxxxxxx
```

### 3️⃣ أعد تشغيل الخادم
```powershell
# اضغط Ctrl+C لإيقاف الخادم
# ثم شغله مرة أخرى
npm run dev
```

**تم! الخريطة ستعمل الآن** ✅

---

📖 **للمزيد من التفاصيل**: اقرأ ملف `SETUP_GOOGLE_MAPS.md`
