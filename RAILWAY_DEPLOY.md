# 🚂 دليل النشر على Railway.com

هذا الدليل يشرح كيفية نشر مشروع **دليلك - Dalilak** على Railway.com خطوة بخطوة.

## ✅ المتطلبات الأساسية

1. حساب على [Railway.app](https://railway.app) (مجاني)
2. حساب GitHub (لربط المشروع)
3. **Google Maps API Key** (مهم جداً!)

---

## 🔑 الخطوة 1: الحصول على Google Maps API Key

**يجب عمل هذه الخطوة أولاً قبل النشر!**

1. اذهب إلى [Google Cloud Console](https://console.cloud.google.com/)
2. أنشئ مشروع جديد:
   - اضغط على القائمة المنسدلة في الأعلى
   - اختر **New Project**
   - أدخل اسم المشروع (مثلاً: "Dalilak")
   - اضغط **Create**

3. فعّل **Maps JavaScript API**:
   - من القائمة الجانبية: **APIs & Services** → **Library**
   - ابحث عن: `Maps JavaScript API`
   - اضغط على النتيجة ثم **ENABLE**

4. أنشئ API Key:
   - من القائمة الجانبية: **APIs & Services** → **Credentials**
   - اضغط **+ CREATE CREDENTIALS** → **API key**
   - انسخ المفتاح (سيبدأ بـ `AIza...`)
   - (اختياري) يمكنك تقييد المفتاح لأمان أفضل:
     - اضغط **EDIT API KEY**
     - في **Application restrictions**: اختر **HTTP referrers**
     - أضف domain Railway الخاص بك لاحقاً

5. **احتفظ بالمفتاح** - ستحتاجه في الخطوة 4!

---

## 📤 الخطوة 2: رفع المشروع على GitHub

### الطريقة أ: إذا لم يكن المشروع على GitHub

```bash
# 1. تهيئة Git
git init

# 2. إضافة جميع الملفات
git add .

# 3. عمل Commit
git commit -m "Initial commit: Dalilak Real Estate Map"

# 4. إنشاء Repository على GitHub
# اذهب إلى github.com/new وأنشئ repository جديد (مثلاً: dalilak-map)

# 5. ربط المشروع المحلي بـ GitHub
git remote add origin https://github.com/YOUR_USERNAME/dalilak-map.git
git branch -M main
git push -u origin main
```

### الطريقة ب: إذا كان المشروع موجود على GitHub

```bash
# فقط تأكد من رفع آخر التغييرات
git add .
git commit -m "Prepare for Railway deployment"
git push
```

---

## 🚀 الخطوة 3: إنشاء مشروع على Railway

### 3.1 تسجيل الدخول

1. اذهب إلى [railway.app](https://railway.app)
2. اضغط **Login** أو **Start a New Project**
3. سجل الدخول باستخدام حساب GitHub الخاص بك

### 3.2 إنشاء مشروع جديد

1. من Dashboard، اضغط **+ New Project**
2. اختر **Deploy from GitHub repo**
3. إذا لم تكن ربطت GitHub من قبل:
   - اضغط **Configure GitHub App**
   - امنح Railway الصلاحيات للوصول إلى repositories
4. اختر المشروع (`dalilak-map` أو الاسم الذي اخترته)
5. Railway سيبدأ في بناء المشروع تلقائياً

---

## ⚙️ الخطوة 4: إضافة المتغيرات البيئية

**هذه أهم خطوة!** بدون المفتاح، الخريطة لن تعمل.

1. في صفحة المشروع على Railway، اضغط على الـ **Service** الخاص بك
2. اذهب إلى تبويب **Variables**
3. اضغط **+ New Variable**
4. أضف المتغير التالي:

   | Variable | Value |
   |----------|-------|
   | `VITE_API_KEY` | `AIza...` (المفتاح الذي حصلت عليه من الخطوة 1) |

5. اضغط **Add** أو **Save**
6. Railway سيعيد بناء ونشر المشروع تلقائياً

### مثال:
```
VITE_API_KEY=AIzaSyDXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

---

## 🌐 الخطوة 5: الحصول على رابط المشروع

1. بعد انتهاء عملية البناء والنشر (Build & Deploy)
2. في تبويب **Settings** → **Networking**
3. اضغط **Generate Domain**
4. Railway سيعطيك رابط مثل: `https://your-app.up.railway.app`
5. افتح الرابط للتحقق من أن كل شيء يعمل! 🎉

---

## 🔍 الخطوة 6: التحقق من عمل المشروع

افتح الرابط الذي حصلت عليه وتحقق من:

- ✅ الصفحة تفتح بدون أخطاء
- ✅ الخريطة تظهر (قد تستغرق ثوانٍ قليلة للتحميل)
- ✅ الأزرار والفلاتر تعمل
- ✅ يمكنك إضافة عقارات (إذا كنت admin)

### إذا لم تعمل الخريطة:

1. افتح **Developer Tools** (F12)
2. اذهب إلى tab **Console**
3. ابحث عن الأخطاء:

   **الخطأ**: `InvalidKeyMapError` أو `Google Maps JavaScript API error`
   - **الحل**: تأكد من أن `VITE_API_KEY` موجود في Variables على Railway
   - تأكد من تفعيل Maps JavaScript API في Google Cloud

   **الخطأ**: `API Key is missing`
   - **الحل**: أضف `VITE_API_KEY` في Variables على Railway

4. إذا قمت بتعديل المتغيرات، Railway سيعيد النشر تلقائياً

---

## 📊 مراقبة المشروع

### Deployments (عمليات النشر)
- يمكنك رؤية تاريخ النشر في تبويب **Deployments**
- كل push جديد على GitHub سينشئ deployment جديد

### Logs (السجلات)
- في تبويب **Logs** يمكنك مراقبة:
  - Build Logs (سجلات البناء)
  - Deploy Logs (سجلات النشر)
  - Runtime Logs (سجلات التشغيل)

### Metrics (احصائيات الأداء)
- CPU Usage
- Memory Usage
- Network Traffic

---

## 🔄 التحديثات المستقبلية

عند عمل تحديثات على المشروع:

```bash
# 1. عمل التعديلات المطلوبة
# 2. رفعها على Git
git add .
git commit -m "وصف التحديث"
git push

# 3. Railway سينشر التحديثات تلقائياً! 🚀
```

---

## ⚙️ إعدادات متقدمة (اختيارية)

### تخصيص Domain

1. في **Settings** → **Networking**
2. يمكنك إضافة domain مخصص (مثل: `dalilak.com`)
3. اتبع التعليمات لإضافة DNS records

### زيادة الموارد

إذا احتجت موارد أكثر (RAM/CPU):
- في **Settings** → **Resources**
- يمكنك ترقية الخطة

### Environment Branches

Railway يدعم نشر branches مختلفة:
- `main` → Production
- `develop` → Staging

---

## 🆘 حل المشاكل الشائعة

### المشكلة: Build فشل (Build Failed)

**الحلول:**
1. تحقق من **Build Logs** لمعرفة الخطأ
2. تأكد من أن `package.json` صحيح
3. تأكد من أن جميع dependencies موجودة

### المشكلة: التطبيق لا يفتح

**الحلول:**
1. تحقق من **Deploy Logs**
2. تأكد من أن port صحيح (Railway يستخدم متغير `PORT`)
3. في `vite.config.ts` تأكد من:
   ```typescript
   server: {
     host: '0.0.0.0', // مهم!
   }
   ```

### المشكلة: الخريطة لا تظهر

**الحلول:**
1. **أهم شيء:** تأكد من إضافة `VITE_API_KEY` في Variables
2. تأكد من تفعيل Maps JavaScript API في Google Cloud
3. تحقق من Console في المتصفح للأخطاء

### المشكلة: Auto-deploy لا يعمل

**الحلول:**
1. في **Settings** → **Service**
2. تأكد من تفعيل **Watch Paths** أو **Auto Deploy**
3. تحقق من أن Railway لديه صلاحيات للـ repository

---

## 💰 التكلفة

Railway يقدم:
- ✅ **Free Tier**: $5 قيمة استخدام شهرياً مجاناً
- ✅ كافي لمعظم المشاريع الصغيرة
- ✅ Pay-as-you-go بعد نفاد الرصيد المجاني

---

## 📚 موارد إضافية

- [Railway Documentation](https://docs.railway.app/)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Google Maps API Documentation](https://developers.google.com/maps/documentation/javascript)

---

## ✅ Checklist النشر

قبل النشر، تأكد من:

- [ ] المشروع يعمل محلياً بدون أخطاء
- [ ] لديك Google Maps API Key وتم تفعيل Maps JavaScript API
- [ ] المشروع مرفوع على GitHub
- [ ] أضفت `VITE_API_KEY` في Railway Variables
- [ ] تم إنشاء Domain على Railway
- [ ] اختبرت التطبيق على الرابط المباشر

---

🎉 **مبروك! مشروعك الآن Live على الإنترنت!**

للدعم الفني، راجع ملف `README.md` أو `SETUP_GOOGLE_MAPS.md`
