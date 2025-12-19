# 🚀 دليلك - Dalilak Real Estate Map

تطبيق خريطة تفاعلية للعقارات باللغة العربية.

## 📖 ملفات التوثيق

اختر الملف المناسب لاحتياجك:

| الملف | الوصف | متى تستخدمه |
|-------|-------|-------------|
| **[QUICK_START.md](QUICK_START.md)** | بدء سريع في 3 خطوات | ابدأ من هنا! |
| **[RAILWAY_DEPLOY.md](RAILWAY_DEPLOY.md)** | دليل النشر الكامل على Railway | عند النشر على الإنترنت |
| **[DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)** | قائمة تحقق شاملة | للتأكد من كل شيء |
| **[FIX_MAP.md](FIX_MAP.md)** | حل مشاكل الخريطة | عند وجود مشاكل |
| **[SETUP_GOOGLE_MAPS.md](SETUP_GOOGLE_MAPS.md)** | دليل Google Maps مفصل | للحصول على API Key |
| **[README.md](README.md)** | هذا الملف - معلومات عامة | للمراجعة الشاملة |

---


## 🛠️ التقنيات المستخدمة

- **React 19** - واجهة المستخدم
- **Vite** - أداة البناء
- **TypeScript** - لغة البرمجة
- **Google Maps API** - الخرائط التفاعلية
- **Tailwind CSS** - التصميم

## 📦 التثبيت المحلي

### 1. تثبيت المكتبات

```bash
npm install
```

### 2. إعداد المتغيرات البيئية

أنشئ ملف `.env.local` في المجلد الرئيسي:

```bash
# انسخ الملف المثال
copy .env.example .env.local
```

ثم أضف **Google Maps API Key** الخاص بك:

```env
VITE_API_KEY=AIzaSy...your_actual_api_key
```

#### 🔑 كيفية الحصول على Google Maps API Key:

1. اذهب إلى [Google Cloud Console](https://console.cloud.google.com/)
2. أنشئ مشروع جديد (أو اختر مشروع موجود)
3. فعّل **Maps JavaScript API**:
   - انتقل إلى: **APIs & Services** → **Library**
   - ابحث عن: **Maps JavaScript API**
   - اضغط **Enable**
4. أنشئ API Key:
   - انتقل إلى: **APIs & Services** → **Credentials**
   - اضغط **Create Credentials** → **API Key**
   - انسخ المفتاح

### 3. تشغيل المشروع

```bash
npm run dev
```

المشروع سيعمل على: `http://localhost:3000`

## 🚀 النشر على Railway.com

### الطريقة 1: عبر GitHub

1. **ارفع المشروع على GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/username/dalilak.git
   git push -u origin main
   ```

2. **اربط المشروع بـ Railway**:
   - اذهب إلى [railway.app](https://railway.app)
   - اضغط **New Project**
   - اختر **Deploy from GitHub repo**
   - اختر المشروع

3. **إضافة المتغيرات البيئية**:
   - في صفحة المشروع على Railway
   - اذهب إلى **Variables**
   - أضف:
     ```
     VITE_API_KEY=AIzaSy...your_actual_api_key
     ```

4. **تكوين Build**:
   Railway سيكتشف الإعدادات تلقائياً من `package.json`:
   - **Build Command**: `npm run build`
   - **Start Command**: `npm run preview`

### الطريقة 2: عبر Railway CLI

```bash
# تثبيت Railway CLI
npm i -g @railway/cli

# تسجيل الدخول
railway login

# إنشاء مشروع جديد
railway init

# إضافة المتغيرات البيئية
railway variables set VITE_API_KEY=your_api_key_here

# نشر المشروع
railway up
```

## 📁 هيكل المشروع

```
dalilak-real-estate-map/
├── components/          # مكونات React
│   ├── Header.tsx
│   ├── MapComponent.tsx
│   ├── FilterControls.tsx
│   ├── PropertyGallery.tsx
│   └── ...
├── services/           # خدمات التخزين
├── App.tsx            # المكون الرئيسي
├── index.tsx          # نقطة الدخول
├── types.ts           # تعريفات TypeScript
├── constants.ts       # الثوابت
├── .env.local         # المتغيرات البيئية (محلي)
├── .env.example       # مثال للمتغيرات البيئية
├── package.json
└── vite.config.ts
```

## ⚙️ Build Commands

```json
{
  "scripts": {
    "dev": "vite",              // التطوير المحلي
    "build": "vite build",      // بناء للإنتاج
    "preview": "vite preview"   // معاينة build
  }
}
```

## 🔒 ملاحظات الأمان

- ⚠️ **لا تشارك** ملف `.env.local` أو المفاتيح الخاصة بك
- ✅ ملف `.env.local` مستثنى من Git تلقائياً (في `.gitignore`)
- ✅ استخدم `.env.example` كمرجع للآخرين

## 🌍 المتغيرات البيئية المطلوبة

| المتغير | الوصف | مطلوب |
|---------|-------|-------|
| `VITE_API_KEY` | Google Maps API Key | ✅ نعم |
| `GEMINI_API_KEY` | Gemini API Key (للميزات المستقبلية) | ❌ لا |

## 🐛 حل المشاكل

### الخريطة لا تعمل؟

1. تأكد من إضافة `VITE_API_KEY` في `.env.local`
2. تأكد من تفعيل **Maps JavaScript API** في Google Cloud
3. أعد تشغيل الخادم بعد تعديل `.env.local`:
   ```bash
   # أوقف الخادم (Ctrl+C)
   npm run dev
   ```

### خطأ "InvalidKeyMapError"؟

- المفتاح غير صحيح أو لم يتم تفعيل Maps JavaScript API
- تأكد من المفتاح في Google Cloud Console

### على Railway لا يعمل؟

1. تأكد من إضافة `VITE_API_KEY` في متغيرات Railway
2. تأكد من أن Build Command هو: `npm run build`
3. راجع الـ Logs في Railway للأخطاء

## 📞 الدعم الفني

للمساعدة أو الإبلاغ عن مشاكل، راجع ملفات التوثيق:
- `FIX_MAP.md` - حل مشاكل الخريطة
- `SETUP_GOOGLE_MAPS.md` - دليل تفصيلي لـ Google Maps

## 📝 الترخيص

هذا المشروع للاستخدام الشخصي والتعليمي.

---

صنع بـ ❤️ في مصر
