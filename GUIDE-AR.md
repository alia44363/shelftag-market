# شرح مشروع ShelfTag Market — خطوة بخطوة

## ابدأ من هون: الخطوات حسب الأولوية

> ⚠️ **قبل كل إشي:** المشروع بيقول إن المرحلة 2 لازم تكمّل نفس فكرة المرحلة 1. إذا سلّمتوا المرحلة 1 بفكرة غير السوبر ماركت، احكوا مع الدكتور قبل ما تسلّموا هاد.

### 🔴 أولوية 1: لازم عشان التسليم (آخر موعد الأربعاء 23 ديسمبر 2026، الساعة 11:59 بالليل)

| # | الخطوة | وين الشرح |
| --- | --- | --- |
| 1 | شغّل المشروع على جهازك وتأكد إنه شغال | قسم 7 |
| 2 | ارفع المشروع على GitHub، وكل واحد بالفريق يعمل commits من حسابه | قسم 8-أ + قسم 12 |
| 3 | اعمل قاعدة بيانات MongoDB Atlas مجانية | قسم 8-ب |
| 4 | انشر السيرفر على Render | قسم 8-ج |
| 5 | عبّي المنتجات بقاعدة البيانات (`npm run seed`) | قسم 8-د |
| 6 | انشر الموقع على Render، وبعدين حط `CLIENT_URL` بالسيرفر | قسم 8-هـ و 8-و |
| 7 | عبّي الأسماء والروابط و AI-USE.md و submission-links.txt | قسم 11 |
| 8 | نزّل الـ ZIP من GitHub وسلّمه على Moodle مع submission-links.txt | قسم 11 |

### 🟡 أولوية 2: قبل المناقشة

| # | الخطوة | وين الشرح |
| --- | --- | --- |
| 9 | افهم كيف المشروع شغال | الأقسام 2 لـ 6 |
| 10 | تدرّب على الأسئلة والتعديلات اللي ممكن يطلبها الدكتور | قسم 9 و 10 |
| 11 | افتح الكود بـ VS Code، وتدرّب تشغّله وتلاقي الملفات المهمة بسرعة | قسم 13 |

---

## 1. الفكرة

موقع سوبر ماركت. كل منتج بيطلع كأنه **ليبل سعر أصفر على رف**، والأقسام هي **ممرات (Aisles)**.
- أي حدا بيقدر يشوف المنتجات، ويبحث فيها، ويفلترها حسب الممر، ويرتّبها.
- اللي عنده حساب بيقدر يضيف منتجات.
- **بس صاحب المنتج** بيقدر يعدّله أو يحذفه.

---

## 2. شو يعني MERN؟ (بتشبيه السوبر ماركت)

| الجزء | دوره | التشبيه |
| --- | --- | --- |
| **React** (مجلد `client`) | الصفحات اللي بتشوفها | الزبون |
| **Express + Node** (مجلد `server`) | بيستقبل الطلبات وبيرد عليها | الكاشير |
| **MongoDB** | المكان اللي بتنحفظ فيه البيانات | المخزن |

الزبون (React) ما بيدخل المخزن بنفسه. بيطلب من الكاشير (Express)، والكاشير بيجيب من المخزن (MongoDB) وبيرجعله الجواب.

---

## 3. خريطة الملفات

### السيرفر `server/src`

| الملف | شو بيعمل |
| --- | --- |
| `index.js` | نقطة البداية: بيتصل بـ MongoDB وبيشغّل السيرفر |
| `app.js` | بيركّب السيرفر: CORS، قراءة JSON، الـ session، الـ routes |
| `config.js` | كل الإعدادات اللي جاية من `.env` |
| `models/User.js` | شكل المستخدم: username و passwordHash |
| `models/Product.js` | شكل المنتج: الاسم، القسم، السعر، الوحدة، المخزون، الإيموجي، الوصف، **owner** |
| `routes/auth.js` | تسجيل حساب، دخول، خروج، "مين أنا؟" |
| `routes/products.js` | عرض، إضافة، تعديل، حذف المنتجات (CRUD) |
| `middleware/requireAuth.js` | بيوقف أي حدا مش مسجّل دخول (401) |
| `middleware/errorHandler.js` | بيحوّل الأخطاء لرسائل واضحة مع الكود الصح |
| `data/seedData.js` | الـ 13 منتج الأوليين |
| `seed.js` | أمر `npm run seed` لتعبئة قاعدة البيانات الحقيقية |
| `dev-memory.js` | للتجربة على جهازك بس: قاعدة بيانات مؤقتة |

### الموقع `client/src`

| الملف | شو بيعمل |
| --- | --- |
| `main.jsx` | بيشغّل React مع الـ Router |
| `App.jsx` | فيه المستخدم الحالي (`user`) وكل الصفحات (Routes) |
| `api.js` | دالة وحدة لكل الطلبات للسيرفر، وبتبعت الكوكي مع كل طلب |
| `constants.js` | الممرات، الوحدات، الإيموجي، خيارات الترتيب، العملة |
| `components/Header.jsx` | الشريط الأخضر فوق + قائمة الموبايل |
| `components/AisleSign.jsx` | لافتة الممر الخضرا (عنوان كل صفحة) |
| `components/FilterBar.jsx` | البحث + الترتيب + أزرار الممرات |
| `components/ProductList.jsx` | شبكة المنتجات، أو رسالة "فاضي" |
| `components/ProductCard.jsx` | كرت المنتج (الرف + الليبل الأصفر + أزرار التعديل والحذف) |
| `components/ProductForm.jsx` | فورم الإضافة والتعديل (نفس الفورم للاثنين) |
| `components/FormField.jsx` | الـ label مع الـ input ورسالة الخطأ |
| `components/ReceiptCard.jsx` | شكل الإيصال لصفحات الدخول والتسجيل |
| `components/StatusMessage.jsx` | رسائل التحميل، النجاح، الخطأ، والفاضي |
| `pages/*.jsx` | الصفحات: المنتجات، إضافة، تعديل، دخول، تسجيل، عن الموقع، 404 |
| `styles.css` | كل التصميم |

---

## 4. رحلة طلب واحد: لما تضيف منتج

1. بتعبّي الفورم، و`ProductForm` بيتأكد من القيم (`validate`). إذا في غلط، الرسالة بتطلع تحت الحقل.
2. `AddProductPage` بيبعت `POST /api/products` عن طريق `api.js`.
3. المتصفح بيبعت **الكوكي** مع الطلب.
4. بالسيرفر، `express-session` بيقرأ الكوكي وبيعرف مين إنت (`req.session.userId`).
5. `requireAuth`: إذا مش مسجّل دخول بيرجع **401**.
6. `routes/products.js` بيعمل المنتج، و**owner = إنت دايماً** (ما منقبله من الطلب).
7. Mongoose بيتأكد من قواعد `Product.js`. إذا في غلط بيرجع **400**.
8. إذا كله تمام بيرجع **201** مع المنتج، وReact بيرجعك على الرئيسية مع رسالة نجاح.

---

## 5. البحث + الفلتر + الترتيب مع بعض (شرط مهم بالمشروع)

بملف `pages/ProductsPage.jsx`:

```js
const visibleProducts = products
  .filter((product) => category === "All" || product.category === category) // الممر
  .filter((product) => product.name.toLowerCase().includes(searchText))     // البحث
  .sort(sortOption.compare);                                                // الترتيب
```

- القيم التلاتة (`search` و`category` و`sortBy`) محفوظة بـ `useState`.
- `FilterBar` ما بيفلتر إشي بنفسه. بس بيعرض القيم (props) وبيخبّر الصفحة لما تتغير (`onSearchChange` ...).
- كل ما تغيّر قيمة، React بيعيد الحساب، والتلاتة بيشتغلوا مع بعض بنفس الوقت.

---

## 6. تسجيل الدخول والأمان

- **الباسورد:** ما بينحفظ أبداً كما هو. بينحفظ كـ hash بـ `bcrypt`، وما بيرجع للمتصفح أبداً (`select: false` بـ `User.js`).
- **الـ Session:** بعد الدخول، السيرفر بيحفظ `userId` بالـ session (بـ MongoDB)، وبيبعت للمتصفح كوكي فيها رقم عشوائي بس. الكوكي `httpOnly`، يعني الجافاسكربت ما بتقدر تقرأها.
- **الملكية (Authorization):** بـ `routes/products.js`:
  ```js
  Product.findOneAndUpdate({ _id: req.params.id, owner: req.session.userId }, ...)
  ```
  يعني بندوّر على منتج **بهاد الرقم وإلك إنت**. إذا مش إلك ما بنلاقيه، فبنرجع **403**.
- إخفاء زر Edit بـ React بس للشكل. **الحماية الحقيقية بالسيرفر**، حتى لو حدا جرّب من Postman.

---

## 7. شغّله على جهازك

بدك تفتح **Terminal اثنين** (PowerShell).

**Terminal 1، السيرفر:**
```powershell
cd shelftag-market\server
npm install
npm run dev:memory
```
أول مرة رح ينزّل MongoDB للتجربة (حوالي 280MB، مرة وحدة بس). استنى لحد ما يطلع `API running on http://localhost:4000`.

**Terminal 2، الموقع:**
```powershell
cd shelftag-market\client
npm install
npm run dev
```
افتح الرابط اللي بيطلع (عادة http://localhost:5173).

- حساب للتجربة: `demo_store` وكلمة السر `demo12345`. هاد **للتجربة على جهازك بس**.
- `dev:memory` قاعدة بيانات مؤقتة، يعني كل إشي بيروح لما توقف السيرفر.

---

## 8. النشر على الإنترنت (كله ببلاش)

### أ. GitHub
1. نزّل **Git** من git-scm.com (ببلاش).
2. اعمل Repository **Public** على GitHub اسمه `shelftag-market`.
3. من داخل مجلد `shelftag-market`:
   ```powershell
   git init
   git add .
   git status
   ```
   **وقف هون:** تأكد إنه ما في `.env` ولا `node_modules` ولا `submission-links.txt` بالقائمة (قسم 12). إذا كله تمام كمّل:
   ```powershell
   git commit -m "First version of ShelfTag Market"
   git branch -M main
   git remote add origin https://github.com/USERNAME/shelftag-market.git
   git push -u origin main
   ```
4. ضيف زملاءك (Settings ← Collaborators). **كل واحد لازم يعمل commits من حسابه على شغل حقيقي.** المشروع بيحسب علامات على هيك.

### ب. MongoDB Atlas (قاعدة البيانات)
1. سجّل بـ mongodb.com/atlas، واعمل Cluster من نوع **M0 Free**.
2. **Database Access:** اعمل user وكلمة سر واحفظهم. خلّي كلمة السر **حروف وأرقام بس** (الرموز زي `@` و`#` بتخرّب الرابط).
3. **Network Access:** ضيف `0.0.0.0/0`. هاد لازم لأن عنوان Render بيتغير، وقاعدة البيانات بتضل محمية بالـ user وكلمة السر.
4. **Connect ← Drivers:** انسخ الرابط، وحط كلمة السر مكان `<password>`، وزيد `shelftag` بعد `.net/`:
   `mongodb+srv://user:PASS@cluster0.xxxx.mongodb.net/shelftag?retryWrites=true&w=majority`
5. هاد الرابط **سرّي**. بيروح بس على `server/.env` وعلى Render، **مش على GitHub ولا على واتساب**.

### ج. Render: السيرفر (Web Service)
1. سجّل بـ render.com بحساب GitHub.
2. **New ← Web Service** واختار الـ repo.
3. Root Directory: `server` · Build: `npm install` · Start: `npm start` · Instance: **Free**
4. **Environment**، ضيف:
   - `MONGODB_URI` = رابط Atlas
   - `SESSION_SECRET` = نص عشوائي طويل. بتقدر تولّده بهاد الأمر:
     ```powershell
     node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
     ```
   - `NODE_ENV` = `production`
5. بعد ما يخلص، افتح `https://اسم-السيرفر.onrender.com/api/health`، لازم يطلع `{"status":"ok"}`.

### د. عبّي المنتجات بقاعدة البيانات
بمجلد `server`، انسخ `.env.example` وسمّيه `.env`. حط فيه `MONGODB_URI` تبع Atlas، و`SEED_PASSWORD` (كلمة سر من اختيارك لحساب `demo_store`)، وبعدين:
```powershell
npm run seed
```

### هـ. Render: الموقع (Static Site)
1. **New ← Static Site** واختار نفس الـ repo.
2. Root Directory: `client` · Build: `npm install && npm run build` · Publish Directory: `dist`
3. **Redirects/Rewrites**، ضيف قاعدتين **بهاد الترتيب**، والـ Action بالاثنتين **Rewrite**:
   | Source | Destination |
   | --- | --- |
   | `/api/*` | `https://اسم-السيرفر.onrender.com/api/*` |
   | `/*` | `/index.html` |

   الأولى بتخلي الموقع والسيرفر كأنهم على نفس العنوان، فالكوكي بتشتغل حتى على الآيفون. الثانية بتخلي الـ refresh يشتغل على أي صفحة.

### و. آخر خطوة
بالسيرفر على Render ضيف `CLIENT_URL` = رابط الموقع (بدون `/` بالآخر)، واحفظ.

### ز. جرّب
سجّل حساب، ضيف منتج، عدّله، احذفه، اطلع. بعدها افتح حساب ثاني وتأكد إنه ما بيقدر يعدّل منتجك.

**إذا صار مشكلة:**
- أول فتحة بطيئة (تقريبا دقيقة): سيرفر Render المجاني بينام. استنى واعمل refresh.
- الدخول ما بيثبت: تأكد من قاعدة `/api/*`. أو كحل ثاني، حط بالموقع `VITE_API_URL` = رابط السيرفر واعمل Deploy من جديد (هالحل بيشتغل على Chrome وEdge، بس ممكن Safari يمنعه).

---

## 9. أسئلة ممكن يسألها الدكتور (مع جواب قصير)

1. **وين الفلتر والترتيب؟** بـ `ProductsPage.jsx`: `.filter()` مرتين و`.sort()`، والتلاتة على نفس القائمة.
2. **شو الـ props؟ أعطيني مثال.** `ProductsPage` بيمرّر `search` و`onSearchChange` لـ `FilterBar`. وبيمرّر `product` و`canEdit` و`onDelete` لـ `ProductCard`.
3. **شو الـ hooks اللي استخدمتوها؟** `useState`، `useEffect`، `useNavigate`، `useParams`، `useLocation`.
4. **كيف الموقع بيعرف إنك مسجّل دخول بعد الـ refresh؟** `App.jsx` بينادي `/api/auth/me` أول ما يفتح.
5. **كيف بتحفظوا الباسورد؟** bcrypt hash، وما بنرجعه أبداً.
6. **شو بيصير إذا حدا حاول يعدّل منتج مش إله؟** السيرفر بيرجع 403، لأن البحث بالداتابيس فيه `owner: userId`.
7. **ليش Session مش JWT؟** المشروع طالب sessions مع cookies. الكوكي فيها رقم بس، والمعلومات محفوظة بالسيرفر.
8. **شو CORS؟** المتصفح بيمنع موقع يطلب من سيرفر على عنوان ثاني، إلا إذا السيرفر سمحله. بـ `app.js`: `cors({ origin: CLIENT_URL, credentials: true })`.
9. **شو معنى 400 / 401 / 403 / 404 / 409؟** بيانات غلط / مش مسجّل دخول / مش إلك / مش موجود / الاسم مستخدم.
10. **وين الأسرار (كلمات السر)؟** بـ `.env` على جهازك وبالـ Environment على Render. ملف `.env` مش على GitHub (`.gitignore`).
11. **ليش إيموجي مش صور؟** رفع الصور مش مطلوب بالمشروع، والإيموجي بتخلي الموقع خفيف.

---

## 10. تعديلات صغيرة ممكن يطلبها منك (ووين بتعملها)

| الطلب | وين بتعدّل |
| --- | --- |
| ضيف قسم (ممر) جديد | `client/src/constants.js` (CATEGORIES) **و** `server/src/models/Product.js` (CATEGORIES) |
| غيّر العملة | `client/src/constants.js`، السطر `CURRENCY` |
| ضيف خيار ترتيب (مثلاً حسب المخزون) | `SORT_OPTIONS` بـ `constants.js` |
| غيّر رقم "Only X left" | `ProductCard.jsx`، السطر `product.stock <= 5` |
| ضيف حقل جديد (مثلاً brand) | `Product.js` (schema) ← `EDITABLE_FIELDS` بـ `routes/products.js` ← `ProductForm.jsx` ← `ProductCard.jsx` |
| غيّر طول الباسورد الأدنى | `routes/auth.js` **و** `RegisterPage.jsx` |

---

## 11. قبل التسليم

- [ ] أسماء الفريق وأدوارهم بـ `client/src/pages/AboutPage.jsx` (**بدون** أرقام جامعية، لأن الموقع عام)
- [ ] الروابط ومساهمة كل واحد بـ `README.md`
- [ ] قسم "What the team did" بـ `AI-USE.md` (بصدق)
- [ ] `submission-links.txt`: الأسماء، الأرقام الجامعية، الروابط، و commit hash. **هاد بيتسلّم على Moodle بس، مش على GitHub**
- [ ] الـ ZIP: من GitHub ← **Code ← Download ZIP**. هيك بيطلع بدون `node_modules` وبدون `.env`

---

## 12. شو بينرفع على GitHub، وكيف الأسرار محمية

### ✅ بينرفع
`README.md` · `AI-USE.md` · `GUIDE-AR.md` · `.gitignore` · مجلد `client` (بدون `node_modules`) · مجلد `server` (بدون `node_modules`) · ملفات `.env.example` (فيها أمثلة بس، **ولا سر**)

### ❌ ما بينرفع أبداً (ملف `.gitignore` بيمنعهم)
| الملف | ليش |
| --- | --- |
| `.env` | فيه كلمة سر قاعدة البيانات و `SESSION_SECRET` |
| `node_modules` | كبير كتير، وبيرجع بـ `npm install` |
| `dist` | Render بيبنيه لحاله |
| `submission-links.txt` | فيه الأرقام الجامعية |

### 🔒 كيف المفاتيح محمية
- **ولا سر مكتوب بالكود.** كل الأسرار بـ `.env` على جهازك، وبالـ **Environment** على Render.
- `.env.example` فيه أمثلة بس. السر الحقيقي بينحط بـ `.env`.
- أي قيمة بتبلش بـ `VITE_` بتطلع بالموقع وأي حدا بيقدر يشوفها. **ما تحط فيها سر أبداً.**
- كلمات سر المستخدمين محفوظة كـ hash، والكوكي فيها رقم عشوائي بس.
- **قبل كل commit:** اكتب `git status` وتأكد إنه ما في `.env`.
- **إذا سر انكشف بالغلط:** غيّر كلمة سر user قاعدة البيانات بـ Atlas، واعمل `SESSION_SECRET` جديد، وحدّثهم على Render.

---

## 13. فتح الكود بـ VS Code (للمناقشة)

### افتح المجلد كله، مش ملف واحد
1. فك الضغط عن `ShelfTag-Market.zip` (كليك يمين ← Extract All).
2. افتح **VS Code** ← File ← **Open Folder** ← اختار مجلد `shelftag-market`.

رح تشوف على الشمال كل الملفات: مجلد `client` (الموقع) ومجلد `server` (السيرفر).
انتبه: البرنامج اسمه **VS Code**، مش Visual Studio.

### الملفات اللي الدكتور غالباً رح يطلبها

| شو بدّه يشوف | الملف |
| --- | --- |
| البحث + الفلتر + الترتيب | `client/src/pages/ProductsPage.jsx` |
| الصفحات (Routing) | `client/src/App.jsx` |
| الـ props بين الـ components | `client/src/components/FilterBar.jsx` و `ProductCard.jsx` |
| الإضافة والتعديل والحذف، ومنع اللي مش صاحب المنتج | `server/src/routes/products.js` |
| التسجيل والدخول وتشفير الباسورد | `server/src/routes/auth.js` |
| شكل البيانات (Schema + owner) | `server/src/models/Product.js` |
| الـ session والكوكي وCORS | `server/src/app.js` |

💡 **Ctrl+P** بيلاقي أي ملف بسرعة إذا كتبت اسمه، وهاد بيفيدك كثير وقت المناقشة.

### شغّله من جوا VS Code (جرّبه قبل المناقشة)
1. من فوق: Terminal ← New Terminal، واكتب:
   ```powershell
   cd server; npm install; npm run dev:memory
   ```
2. افتح terminal ثاني (من زر **+**) واكتب:
   ```powershell
   cd client; npm install; npm run dev
   ```
3. افتح http://localhost:5173
