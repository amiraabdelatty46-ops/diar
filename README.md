# دِيار — موقع عقارات

موقع عقارات كامل بالعربي (RTL) مبني بـ **React + Vite**، جاهز يتحط على GitHub Pages.

- صفحة رئيسية فيها هيرو متحرك، بحث، عقارات مختارة، حاسبة تمويل، وآراء عملاء.
- صفحة عقارات بفلاتر (نوع، منطقة، سعر، عدد غرف، بحث) وترتيب.
- صفحة تفاصيل لكل عقار: معرض صور بلايت بوكس، مميزات، الموقع، ومستشار عقاري.
- مفضلة محفوظة في المتصفح (localStorage).
- أنيميشن: ظهور عند التمرير، عدّادات، شريط تقدم، بارالاكس في الهيرو، وانتقالات بين الصفحات.

## التشغيل على جهازك

محتاجة Node.js 18 أو أحدث.

```bash
npm install
npm run dev
```

هيفتح على `http://localhost:5173`.

## الرفع على GitHub Pages (خطوة بخطوة)

1. اعمل ريبو جديد على GitHub (مثلًا `real-estate`)، من غير README.
2. ارفعي المشروع عليه:
   ```bash
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin https://github.com/USERNAME/real-estate.git
   git push -u origin main
   ```
   أو من واجهة GitHub: **Add file ← Upload files** وارفعي محتويات المجلد (من غير `node_modules`).
3. الملف `.github/workflows/deploy.yml` موجود جاهز — مش محتاجة تعملي حاجة فيه.
4. من الريبو: **Settings ← Pages ← Source ← GitHub Actions**.
5. **Actions ← Deploy to Pages ← Run workflow**.

بعد دقيقة أو دقيقتين الموقع هيفتح على:
`https://USERNAME.github.io/real-estate/`

### ليه الموقع بيفتح تحت `/real-estate/`؟

GitHub Pages بيحط المشروع تحت اسم الريبو، فالملفات لازم تتحمل من نفس المسار. الـ workflow بيحدد
`VITE_BASE` تلقائيًا من اسم الريبو، و`vite.config.js` بيقرأه. يعني لو غيّرتي اسم الريبو، كل حاجة
بتشتغل لوحدها من غير تعديل.

لو عايزة تعملي build محلي بنفس المسار:

```bash
VITE_BASE=/real-estate/ npm run build
```

## تعديل المحتوى

- **العقارات:** كلها في `src/data/properties.js`. انسخي أي عنصر وعدّلي القيم (الاسم، السعر، المدينة، الصور…).
- **الصور:** في `public/images/`. أي صورة جديدة بنفس الاسم بتظهر على طول.
- **الأنواع والمناطق:** `TYPES` و`CITIES` في نفس الملف.
- **الألوان والخطوط:** المتغيرات في أول `src/styles/global.css`.

## ملاحظة

ده موقع بورتفوليو: العقارات والأسعار والأرقام وبيانات المستشارين كلها **بيانات تجريبية**، والفورمات
مش بتبعت بيانات لأي مكان.
