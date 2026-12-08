<div dir="rtl">

# OpticGlass

[English](README.md) · [Français](README.fr.md) · **עברית**

[![CI](https://github.com/shay-acoca/OpticGlass/actions/workflows/ci.yml/badge.svg)](https://github.com/shay-acoca/OpticGlass/actions/workflows/ci.yml) [![CodeQL](https://github.com/shay-acoca/OpticGlass/actions/workflows/codeql.yml/badge.svg)](https://github.com/shay-acoca/OpticGlass/actions/workflows/codeql.yml)

אתר מסחר אלקטרוני להדגמה של משקפיים יוקרתיים: קטלוג, עגלה, הזמנות, חשבונות ולוח ניהול.

**דמו חי:** https://opticglass-web.onrender.com (אתר סטטי, זמין תמיד)
**API:** https://opticglass.onrender.com/api/products (שרת חינמי: הקריאה הראשונה עשויה לקחת עד דקה)

## למה בניתי את זה

רציתי חנות שבה החלקים הקשים אמיתיים: מסננים שנבנים מהנתונים, מחירים שמחושבים בשרת, מלאי שנבדק בזמן ההזמנה, ומנהל שבאמת יכול לנהל הזמנות.

## יכולות עיקריות

- **קטלוג** של 29 מסגרות של מותגים אמיתיים, עם תמונות ברישיון חופשי וקרדיט. מסננים: ראייה או שמש, צורה, מגדר, חומר, צבע, מותג, מחיר, חיפוש ומיון. המסננים נשמרים בכתובת.
- **עגלה ותשלום הדגמה**: ה-API מתמחר כל הזמנה מתוך מסד הנתונים, בודק את המלאי בפעולה אטומית ומחיל קודי הנחה. אין תשלום אמיתי.
- **חשבונות** (JWT), מועדפים, היסטוריית הזמנות עם ביטול, ייצוא נתונים.
- **לוח ניהול**: מוצרים, הזמנות, משתמשים והודעות יצירת קשר.
- **Through the Lens**: מסע תלת־ממד בגלילה, וסטודיו להשוואת 9 גוונים של עדשות ב-6 סביבות. זו הדמיה אסתטית, לא מפרט עדשות.
- רספונסיבי עד 320 פיקסלים. בטלפון המסננים נפתחים בחלונית מלמטה.

## טכנולוגיות

React 18, ‏Vite, ‏React Router 7, ‏Tailwind CSS, ‏Framer Motion · ‏Node.js, ‏Express, ‏MongoDB ‏(Mongoose), ‏JWT, ‏bcrypt · ‏Playwright, ‏Jest · ‏GitHub Actions · ‏Render (אתר סטטי + שירות ווב).

## איך זה עובד

- `frontend/`: אפליקציית React של עמוד יחיד. `npm run build` כותב גם עמוד לכל נתיב, כך שקישורים ישירים עובדים באירוח סטטי.
- `backend/`: ה-API ב-Express. `backend/utils/pricing.js` מחשב את המחירים ומשותף עם צד הלקוח, כך שהסכומים תמיד זהים.
- `scripts/catalogue.mjs`: הגדרת הקטלוג. `node scripts/build-catalogue.mjs` מייצר אותו מחדש, וה-API מסנכרן את מסד הנתונים בעלייה.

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
cd backend && npm run test:unit && npm run test:int
cd frontend && npm test
```

<div dir="rtl">

בדיקות האינטגרציה צריכות MongoDB; ה-CI מפעיל אחד.

## אבטחה

הסיסמאות מוצפנות ב-bcrypt. ה-API מגביל את קצב הבקשות ומסיר HTML ואופרטורים של MongoDB מהקלט. המחיר של הזמנה אף פעם לא מגיע מהדפדפן. ‏CORS מוגבל לאתר. ‏CodeQL רץ בכל push.

## מגבלות ידועות

- התשלומים הם סימולציה.
- הגוונים ב-Through the Lens הם ויזואליים, לא נתונים אופטיים.
- השרת החינמי של ה-API נרדם כשאין בו שימוש.

## איך עבדתי

OpticGlass היה אחד מפרויקטי הפול־סטאק הראשונים שלי. עוזרי קוד מבוססי AI ‏(Claude) עזרו בגרסאות האחרונות (קטלוג, אבטחה, בדיקות). אני עובר על כל שינוי, בודק אותו ומעלה אותו לאוויר.

© Shay Acoca. הקרדיטים לתמונות מופיעים באפליקציה.

</div>
