# OpticGlass

[English](README.md) · [Français](README.fr.md) · **עברית**

[![CI](https://github.com/shay-acoca/OpticGlass/actions/workflows/ci.yml/badge.svg)](https://github.com/shay-acoca/OpticGlass/actions/workflows/ci.yml) [![CodeQL](https://github.com/shay-acoca/OpticGlass/actions/workflows/codeql.yml/badge.svg)](https://github.com/shay-acoca/OpticGlass/actions/workflows/codeql.yml)

<div dir="rtl">

חנות אונליין לדוגמה למשקפיים יוקרתיים: קטלוג אמיתי, עגלה, הזמנות, חשבונות ולוח ניהול.

<a href="https://opticglass-web.onrender.com"><img src="docs/screenshot.jpg" alt="דף הבית של OpticGlass עם קולקציית האביב" width="100%"></a>

**[הדגמה חיה ← opticglass-web.onrender.com](https://opticglass-web.onrender.com)** · אתר סטטי, תמיד זמין

## סקירה

הרבה דמואים של חנויות נעצרים ברשת של מוצרים. ב-OpticGlass החלקים הקשים אמיתיים: הסינונים נובעים מהנתונים, השרת מחשב כל מחיר, המלאי נבדק ברגע ההזמנה, ומנהל יכול לנהל הזמנות והודעות. לא נגבה שום תשלום אמיתי.

## יכולות עיקריות

- **קטלוג** של 29 מסגרות של מותגים אמיתיים, עם תמונות ברישיון חופשי ועם קרדיט.
- **סינונים**: ראייה או שמש, צורה, מגדר, חומר, צבע, מותג, מחיר, חיפוש ומיון. הם נשמרים ב-URL, כך שאפשר לשתף דף מסונן. בטלפון הם נפתחים בחלונית מלמטה.
- **עגלה והזמנת דמו**: קודי הנחה, משלוח חינם מעל סכום מסוים, מלאי שנבדק בשרת.
- **חשבונות** עם JWT: מועדפים, היסטוריית הזמנות, ביטול, ייצוא נתונים.
- **לוח ניהול**: מוצרים, הזמנות, משתמשים והודעות יצירת קשר.
- **Through the Lens**: דף שמונע בגלילה וסטודיו שמשווה 9 גוונים של עדשות ב-6 סביבות. זו הדמיה ויזואלית, לא נתונים אופטיים.

## טכנולוגיות

</div>

<p><img src="https://skillicons.dev/icons?i=js,react,vite,tailwind,nodejs,express,mongodb,githubactions" alt="JavaScript, React, Vite, Tailwind CSS, Node.js, Express, MongoDB, GitHub Actions" height="40"></p>

<div dir="rtl">

| שכבה | טכנולוגיות |
| --- | --- |
| צד לקוח | React 18, Vite, React Router 7, Tailwind CSS, Framer Motion, Axios |
| API | Node.js, Express, Mongoose, JWT, bcrypt, Joi, Helmet, express-rate-limit |
| מסד נתונים | MongoDB |
| בדיקות ואחסון | Node test runner, Playwright, GitHub Actions, Render (אתר סטטי + שירות ווב) |

## איך זה עובד

1. **גלישה.** `useCatalog` טוען את המוצרים מה-API, עם עותק שמובנה באתר כגיבוי. הוא קורא את הסינונים מה-URL ומפעיל אותם עם `applyFilters` (`features/catalog`).
2. **עגלה.** העגלה מציגה סכום שמחושב על ידי `pricing.js`. אותו קובץ קיים בצד הלקוח ובצד השרת, וה-CI בודק ששני העותקים זהים.
3. **הזמנה.** `POST /api/orders` מגיע ל-`createOrder`, שקורא ל-`placeOrder` ‏(`backend/utils/placeOrder.js`). ה-API מתעלם ממחירים שנשלחים מהדפדפן. הוא טוען כל מוצר מחדש מ-MongoDB ושומר את המלאי בעדכון שמצליח רק אם נשאר מספיק. אחר כך `priceOrder` מחשב את הסכומים וההזמנה נשמרת. אם משהו נכשל, המלאי השמור מוחזר.
4. **אחרי ההזמנה.** הלקוח רואה אותה בהיסטוריה ויכול לבטל אותה (`PATCH /api/orders/:id/cancel`), מה שמחזיר את המלאי. המנהל רואה אותה בלוח הניהול.

## ארכיטקטורה

</div>

```
frontend/src/
├── app/          router and providers
├── pages/        one component per route
├── features/     catalog, collection, lens, products
├── widgets/      cart, chat, home sections, layout
└── shared/       API client, data, pricing, UI components
backend/
├── routes/       auth, products, brands, cart, orders, favorites, contact, admin
├── controllers/  request handlers
├── middlewares/  JWT check, admin check, validation, errors
├── models/       Mongoose schemas
└── utils/        pricing, order placement, catalogue sync
scripts/catalogue.mjs   the catalogue definition
```

<div dir="rtl">

בהפעלה, ה-API מסנכרן את מסד הנתונים עם הקטלוג שנוצר על ידי `node scripts/build-catalogue.mjs`.

## הרצה מקומית

</div>

```bash
cd backend && npm ci
cp .env.example .env        # MONGO_URI (or MONGODB_URI), JWT_SECRET
npm start                   # http://localhost:3005

cd ../frontend && npm ci
echo "VITE_API_URL=http://localhost:3005/api" > .env
npm run dev                 # http://localhost:3006
```

<div dir="rtl">

## בדיקות

</div>

```bash
cd backend && npm run test:unit    # 4 pricing tests
cd backend && npm run test:int     # 9 order tests against a real MongoDB
cd frontend && npm test            # Playwright end-to-end tests
```

<div dir="rtl">

ה-CI מריץ את 13 בדיקות ה-API בכל push, בונה את האתר, בודק שקבצי הקטלוג ושני קבצי המחירים זהים, ומריץ CodeQL. בדיקות Playwright רצות מקומית; הן עדיין לא חלק מה-CI.

## מצב הפרויקט

**חנות דמו עובדת, באוויר.** זה אחד מפרויקטי הפול־סטאק הראשונים שלי. הגרסאות הבאות (קטלוג, אבטחה, בדיקות) נעשו בעזרת עוזרי קוד מבוססי AI; אני עובר על כל שינוי, בודק אותו ומעלה אותו לאוויר.

מגבלות ידועות: התשלומים מדומים, גווני העדשות ויזואליים בלבד, ושרת ה-API החינמי נרדם כשאין תנועה.

## דמו חי

- חנות: **https://opticglass-web.onrender.com** (אתר סטטי, תמיד זמין)
- API: https://opticglass.onrender.com/api/products (הקריאה הראשונה יכולה לקחת עד דקה)

© Shay Acoca. קרדיטים לתמונות מופיעים באפליקציה.

</div>
