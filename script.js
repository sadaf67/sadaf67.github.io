// Portfolio data + rendering. Projects: edit the array below, then run `node tools/prerender.mjs`.

// ===== پروژه‌ها — برای افزودن/ویرایش فقط همین آرایه را تغییر دهید =====
// cat: web | rt (بلادرنگ و بازی) | ai (هوش مصنوعی و ربات) | other (دسکتاپ و محتوا) | work (سوابق شرکتی)
// imgs: عکس‌ها در پوشهٔ assets/works
const projects = [
  { cat:"web", icon:"🍽️", imgs:["elite-1","elite-2"], link:"https://elitecatering.ir", live:true,
    tags:["ASP.NET Core 8","Clean Architecture","SignalR","SQL Server","SMS OTP"],
    fa:{c:"رستوران و سفارش آنلاین", t:"رستوران الیت — سفارش آنلاین غذا", s:"منوی آنلاین، سبد خرید، ورود پیامکی و پنل مدیریت کامل؛ فعال روی elitecatering.ir.",
        d:"سامانهٔ سفارش آنلاین غذا برای رستوران و کترینگ الیت، از سفارش مشتری تا مدیریت پیک و صندوق.",
        p:["ورود مشتری با موبایل و کد یکبارمصرف (OTP)","پنل مدیریت منو، سفارش‌ها و صندوق","تعیین محدودهٔ ارسال روی نقشه و کد تخفیف","اعلان لحظه‌ای سفارش جدید با SignalR و اطلاع‌رسانی پیامکی","درگاه پرداخت زرین‌پال"]},
    en:{c:"Restaurant & Ordering", t:"Elite Restaurant — Online Food Ordering", s:"Online menu, cart, SMS login and a full admin panel; live at elitecatering.ir.",
        d:"An end-to-end online ordering platform for Elite restaurant & catering — from customer orders to courier and cashier management.",
        p:["Mobile number + one-time code (OTP) login","Admin panel for menu, orders and cashier","Delivery zones on a map, discount codes","Real-time new-order alerts (SignalR) and SMS notifications","Zarinpal payment gateway"]}},
  { cat:"web", icon:"🧊", imgs:["shop3d-1"],
    tags:["Node.js","Express","Three.js","Multer"],
    fa:{c:"فروشگاه سه‌بعدی", t:"نئوشاپ — فروشگاه سه‌بعدی", s:"نمایش تعاملی و سه‌بعدی محصولات و شوروم مجازی.",
        d:"فروشگاه اینترنتی که مشتری می‌تواند محصول را در فضای سه‌بعدی بچرخاند، بزرگ کند و رنگش را عوض کند.",
        p:["نمایش سه‌بعدی و شوروم مجازی با Three.js","سبد خرید و کد تخفیف","ثبت و پیگیری سفارش با کد رهگیری","پنل مدیریت با آپلود تصویر"]},
    en:{c:"3D Store", t:"NeoShop — 3D E-commerce", s:"Interactive 3D product viewer and a virtual showroom.",
        d:"An online store where customers rotate, zoom and recolor products in 3D before buying.",
        p:["3D viewer and virtual showroom with Three.js","Cart and discount codes","Order placement and tracking code","Admin panel with image upload"]}},
  { cat:"web", icon:"💊", imgs:["elahenaz-1","elahenaz-2","elahenaz-3","elahenaz-4","elahenaz-5"], src:"https://github.com/sadaf67/elahenaz-pharmacy",
    tags:["ASP.NET Core 8 MVC","EF Core","Identity","SQL Server","Unit Tests"],
    fa:{c:"فروشگاه دارویی", t:"داروخانهٔ آنلاین الهه‌ناز", s:"فروشگاه محصولات دارویی و آرایشی‌بهداشتی با درگاه پرداخت و SEO.",
        d:"فروشگاه اینترنتی داروخانه با معماری لایه‌ای و تست خودکار.",
        p:["دسته‌بندی و صفحهٔ محصول","سبد خرید و درگاه پرداخت","پنل مدیریت","بهینه‌سازی برای موتورهای جستجو"]},
    en:{c:"Pharmacy Store", t:"ElaheNaz Online Pharmacy", s:"Pharmacy & cosmetics store with payment gateway and SEO.",
        d:"A layered, test-covered e-commerce site for a pharmacy.",
        p:["Categories and product pages","Cart and payment gateway","Admin panel","Search-engine optimization"]}},
  { cat:"web", icon:"🏢", imgs:[],
    tags:["ASP.NET Core 9","Next.js 16","React 19","PostgreSQL","Docker"],
    fa:{c:"دایرکتوری کسب‌وکار", t:"نماتجارت — دایرکتوری و نیازمندی مشاغل", s:"ثبت آگهی پولی، ورود پیامکی و صفحات بهینه برای SEO.",
        d:"پلتفرم معرفی مشاغل با ساختار استان، شهر، صنف و شغل؛ مستقر روی VPS اختصاصی.",
        p:["ورود فروشنده با OTP پیامکی","ثبت آگهی پولی با زرین‌پال","پنل ادمین جداگانه","اطلاع‌رسانی به ادمین با ربات تلگرام"]},
    en:{c:"Business Directory", t:"NamaTejarat — Business Directory", s:"Paid listings, SMS login and SEO-friendly pages.",
        d:"A business directory organized by province, city, guild and trade; deployed on a dedicated VPS.",
        p:["Seller login with SMS OTP","Paid listings via Zarinpal","Separate admin panel","Admin alerts through a Telegram bot"]}},
  { cat:"web", icon:"🩺", imgs:["clinic-1"], src:"https://github.com/sadaf67/clinic-system",
    tags:["ASP.NET Core 8 API","Next.js","TypeScript","SQL Server","Docker"],
    fa:{c:"سلامت", t:"ClinicSystem — نوبت‌دهی و مدیریت مطب", s:"نوبت‌دهی آنلاین، پروندهٔ الکترونیک بیمار و پنل پزشک و منشی.",
        d:"سامانهٔ مدیریت مطب با معماری تمیز و فرانت‌اند Next.js.",
        p:["نوبت‌دهی آنلاین بیماران","پروندهٔ الکترونیک بیمار","پنل پزشک و پنل منشی"]},
    en:{c:"Healthcare", t:"ClinicSystem — Appointments & Practice Management", s:"Online booking, electronic patient records, doctor and secretary panels.",
        d:"Clinic management system with Clean Architecture and a Next.js front-end.",
        p:["Online patient appointments","Electronic patient records","Doctor and secretary dashboards"]}},
  { cat:"web", icon:"🧪", imgs:["lab-1"], src:"https://github.com/sadaf67/rozhina-lab",
    tags:["ASP.NET Core 8 MVC","Clean Architecture","SQL Server"],
    fa:{c:"سلامت", t:"آزمایشگاه روژینا", s:"نوبت‌دهی آنلاین و مشاهدهٔ آنلاین جواب آزمایش.",
        d:"وب‌سایت و پنل آزمایشگاه طبی.", p:["معرفی خدمات","نوبت‌دهی آنلاین","مشاهدهٔ جواب آزمایش","پنل مدیریت و اخبار"]},
    en:{c:"Healthcare", t:"Rozhina Medical Lab", s:"Online booking and online test results.",
        d:"Website and admin panel for a medical laboratory.", p:["Service catalogue","Online booking","Online test results","Admin panel and news"]}},
  { cat:"web", icon:"🏠", imgs:["roshan-1"], src:"https://github.com/sadaf67/roshan-real-estate",
    tags:["Node.js","TypeScript","Prisma","PostgreSQL","Next.js 14"],
    fa:{c:"املاک", t:"فرتاک — پلتفرم PropTech املاک", s:"جستجوی ملک روی نقشه، CRM، کیف پول، مزایده و داشبورد تحلیلی.",
        d:"پلتفرم املاک با نقش‌های مشتری، مشاور، آژانس و ادمین.",
        p:["ثبت و جستجوی ملک روی نقشه","CRM مدیریت لیدها","کیف پول و زرین‌پال","مزایده و باشگاه مشتریان","داشبورد تحلیلی (BI)"]},
    en:{c:"Real Estate", t:"Fartak — PropTech Platform", s:"Map search, CRM, wallet, auctions and an analytics dashboard.",
        d:"Real-estate platform with customer, agent, agency and admin roles.",
        p:["Property listing and map search","Lead-management CRM","Wallet and Zarinpal","Auctions and loyalty club","BI dashboard"]}},
  { cat:"web", icon:"💍", imgs:["goldshop-1"], src:"https://github.com/sadaf67/gold-shop",
    tags:["ASP.NET Core 8","SignalR","Hangfire","SQL Server"],
    fa:{c:"فروشگاه", t:"GoldShop — فروشگاه طلا و جواهر", s:"قیمت لحظه‌ای طلا و قفل قیمت هنگام خرید.",
        d:"فروشگاه آنلاین طلا با به‌روزرسانی لحظه‌ای قیمت.", p:["قیمت لحظه‌ای طلا","قفل قیمت هنگام خرید","پیگیری سفارش","پنل مدیریت"]},
    en:{c:"E-commerce", t:"GoldShop — Jewelry Store", s:"Live gold prices with price-lock at checkout.",
        d:"Online jewelry store with real-time price updates.", p:["Live gold price","Price lock at checkout","Order tracking","Admin panel"]}},
  { cat:"web", icon:"🎓", imgs:["school-1"], src:"https://github.com/sadaf67/amoozeshgah-system",
    tags:["ASP.NET Core 8","SignalR","Hangfire","SQL Server"],
    fa:{c:"آموزش", t:"سامانهٔ مدیریت آموزشگاه", s:"ثبت‌نام، حضور و غیاب، نمره، تقویم کلاس و پیامک.",
        d:"مدیریت کامل هنرجو، دبیر و درس.", p:["ثبت‌نام و مدیریت هنرجو و دبیر","حضور و غیاب و نمره","تقویم کلاس‌ها و نمودار پیشرفت","ارسال پیامک"]},
    en:{c:"Education", t:"School Management System", s:"Enrollment, attendance, grades, class calendar and SMS.",
        d:"Complete management of students, teachers and courses.", p:["Enrollment, students & teachers","Attendance and grades","Class calendar and progress charts","SMS notifications"]}},
  { cat:"web", icon:"📈", imgs:["market-1"], src:"https://github.com/sadaf67/market-analysis",
    tags:["ASP.NET Core 8","SignalR",".NET 9","Next.js"],
    fa:{c:"مالی", t:"تحلیل بازار و پالس بازار", s:"رصد لحظه‌ای ارز دیجیتال، فارکس، بورس، طلا و دلار.",
        d:"سامانه‌های رصد بازار مالی با بروزرسانی لحظه‌ای و تحلیل هوشمند.", p:["رصد لحظه‌ای بازارهای جهانی و داخلی","داشبورد تحلیلی","معماری ماژولار .NET 9"]},
    en:{c:"Finance", t:"Market Analysis & MarketPulse", s:"Real-time tracking of crypto, forex, stocks, gold and USD.",
        d:"Financial market monitoring with live updates and smart analysis.", p:["Live global and local market tracking","Analytics dashboard","Modular .NET 9 architecture"]}},
  { cat:"web", icon:"🧩", imgs:["mindplay-1"], src:"https://github.com/sadaf67/mindplay",
    tags:["ASP.NET Core 8","Clean Architecture","SQLite"],
    fa:{c:"سلامت", t:"MindPlay — توان‌بخشی شناختی کودک", s:"بازی‌های شناختی، ارزیابی استاندارد و گزارش برای درمانگر و والدین.",
        d:"پلتفرم بازی‌درمانی برای کودکان.", p:["بازی‌های شناختی","ارزیابی استاندارد","گزارش برای کاردرمانگر، روان‌شناس و والدین"]},
    en:{c:"Healthcare", t:"MindPlay — Cognitive Rehab for Kids", s:"Cognitive games, standard assessments and reports for therapists and parents.",
        d:"Play-therapy platform for children.", p:["Cognitive games","Standardized assessments","Reports for therapists and parents"]}},
  { cat:"web", icon:"🎓", imgs:["maharatino-1"],
    tags:["Node.js","Express","SQLite","PWA","Claude API"],
    fa:{c:"آموزش آنلاین", t:"مهارتینو — پلتفرم فروش دورهٔ آنلاین (LMS)", s:"فروش دورهٔ ویدیویی، کلاس زنده، آزمون، گواهی و دستیار هوش مصنوعی.",
        d:"آکادمی آنلاین کامل با پنل مدیر و مدرس، از فروش دوره تا صدور گواهی.",
        p:["سبد خرید، کد تخفیف، کیف پول و زرین‌پال","پخش امن ویدیو با لینک موقت و واترمارک","آزمون، پرسش و پاسخ و گواهی با کد استعلام","خرید اقساطی، اشتراک ماهانه و همکاری در فروش","کلاس زنده، PWA و دستیار هوش مصنوعی زیر هر جلسه"]},
    en:{c:"E-learning", t:"Maharatino — Online Course Platform (LMS)", s:"Video courses, live classes, quizzes, certificates and an AI tutor.",
        d:"A complete online academy with admin and instructor panels, from course sales to certificates.",
        p:["Cart, discount codes, wallet and Zarinpal","Secure video streaming with expiring links and watermark","Quizzes, Q&A and verifiable certificates","Installments, monthly subscription and affiliate program","Live classes, PWA and an AI assistant per lesson"]}},
  { cat:"web", icon:"🛍️", imgs:["none-1"], src:"https://github.com/sadaf67/none-shop",
    tags:["Django 6","DRF","React","TypeScript","PostgreSQL","Docker"],
    fa:{c:"فروشگاه", t:"ن وان (N ONE) — فروشگاه کالای اصل", s:"کاتالوگ با سایز و رنگ، چند درگاه پرداخت، ورود OTP و پنل مدیریت.",
        d:"فروشگاه اینترنتی با بک‌اند Django REST و فرانت React؛ نسخهٔ دوم آن با ASP.NET Core و قابلیت PWA هم ساخته شد.",
        p:["کاتالوگ محصولات با سایز و رنگ","سبد خرید و کد تخفیف","چند درگاه پرداخت و ورود با OTP","پنل مدیریت پیشرفته و مستندات Swagger","نسخهٔ ASP.NET Core 9 با تم طلایی و PWA"]},
    en:{c:"E-commerce", t:"N ONE — Authentic Goods Store", s:"Size/color catalogue, multiple gateways, OTP login and admin panel.",
        d:"Online store with a Django REST back-end and React front-end; a second edition was built with ASP.NET Core as a PWA.",
        p:["Product catalogue with sizes and colors","Cart and discount codes","Multiple payment gateways and OTP login","Advanced admin panel and Swagger docs","ASP.NET Core 9 edition with gold theme and PWA"]}},
  { cat:"web", icon:"👗", imgs:[],
    tags:["Django 6","DRF","React","TypeScript","MediaPipe","PostgreSQL"],
    fa:{c:"فروشگاه", t:"پرناسا — فروشگاه اینترنتی پوشاک", s:"فروشگاه پوشاک حرفه‌ای با پرو مجازی لباس با دوربین.",
        d:"فروشگاه پوشاک با سبد خرید، پنل مدیریت و پرو مجازی مبتنی بر MediaPipe.",
        p:["فروشگاه پوشاک با سبد خرید","پرو مجازی لباس با دوربین (MediaPipe)","پنل مدیریت محصولات و سفارش‌ها"]},
    en:{c:"E-commerce", t:"Parnasa — Clothing Store", s:"Professional clothing store with camera-based virtual try-on.",
        d:"Fashion store with cart, admin panel and MediaPipe virtual try-on.",
        p:["Clothing store with cart","Camera virtual try-on (MediaPipe)","Product and order management panel"]}},
  { cat:"web", icon:"👚", imgs:["fashion-1"], src:"https://github.com/sadaf67/fashion-store",
    tags:["ASP.NET Core 9 MVC","Clean Architecture","EF Core","Identity","SQL Server"],
    fa:{c:"فروشگاه", t:"FashionStore — فروشگاه آنلاین پوشاک", s:"جستجو و فیلتر بر اساس رنگ، سایز و قیمت، سبد خرید و پنل ادمین.",
        d:"فروشگاه پوشاک با معماری تمیز روی ASP.NET Core 9.", p:["جستجو و فیلتر محصولات","سبد خرید و سفارش","پنل ادمین"]},
    en:{c:"E-commerce", t:"FashionStore — Online Clothing Store", s:"Search and filters by color, size and price, cart and admin panel.",
        d:"Clean-Architecture fashion store on ASP.NET Core 9.", p:["Product search and filters","Cart and ordering","Admin panel"]}},
  { cat:"web", icon:"🍰", imgs:["nahourai-1"], src:"https://github.com/sadaf67/nahourai-confectionery",
    tags:["ASP.NET Core 8 MVC","Clean Architecture","EF Core","SQLite"],
    fa:{c:"فروشگاه", t:"نهورای — فروشگاه اینترنتی قنادی", s:"کاتالوگ کیک و شیرینی با سبد خرید و سفارش آنلاین.",
        d:"فروشگاه آنلاین برای قنادی.", p:["کاتالوگ کیک و شیرینی","سبد خرید و سفارش آنلاین","پنل مدیریت محصولات"]},
    en:{c:"E-commerce", t:"Nahourai — Online Pastry Shop", s:"Cake & pastry catalogue with cart and online ordering.",
        d:"An online store for a pastry shop.", p:["Cake and pastry catalogue","Cart and online ordering","Product management"]}},
  { cat:"web", icon:"🛒", imgs:["supermarket-1"], src:"https://github.com/sadaf67/parnasa-supermarket",
    tags:["ASP.NET Core 8 MVC","Clean Architecture","EF Core","SQL Server"],
    fa:{c:"فروشگاه", t:"سوپرمارکت آنلاین", s:"کاتالوگ خواربار با سبد خرید و سفارش آنلاین.",
        d:"فروشگاه اینترنتی مواد غذایی و خواربار.", p:["کاتالوگ و دسته‌بندی خواربار","سبد خرید و سفارش آنلاین","پنل مدیریت"]},
    en:{c:"E-commerce", t:"Online Supermarket", s:"Grocery catalogue with cart and online ordering.",
        d:"An online grocery store.", p:["Grocery catalogue and categories","Cart and online ordering","Admin panel"]}},
  { cat:"web", icon:"📢", imgs:["divar-1"], src:"https://github.com/sadaf67/divar-clone",
    tags:["ASP.NET Core 8","Web API","SignalR","EF Core","SQL Server"],
    fa:{c:"آگهی", t:"پلتفرم آگهی و نیازمندی (سبک دیوار)", s:"ثبت آگهی با عکس، دسته‌بندی پویا، جستجو و چت زنده.",
        d:"پلتفرم آگهی با سه بخش وب، API و پنل ادمین.",
        p:["ثبت آگهی با عکس","دسته‌بندی درختی با ویژگی‌های پویا برای هر دسته","جستجو و فیلتر","چت زندهٔ خریدار و فروشنده با SignalR","پنل ادمین جداگانه"]},
    en:{c:"Classifieds", t:"Classifieds Marketplace (Divar-style)", s:"Listings with photos, dynamic categories, search and live chat.",
        d:"Classifieds platform with separate Web, API and Admin apps.",
        p:["Listings with photos","Category tree with dynamic attributes","Search and filters","Live buyer–seller chat with SignalR","Separate admin panel"]}},
  { cat:"web", icon:"🏙️", imgs:["realestate360-1"], src:"https://github.com/sadaf67/real-estate",
    tags:["ASP.NET Core 8 MVC","Clean Architecture","EF Core","Identity"],
    fa:{c:"املاک", t:"RealEstate — آگهی املاک با تور ۳۶۰ درجه", s:"ثبت آگهی ملک، پروفایل سازندگان و تصویر و ویدیوی ۳۶۰ درجه.",
        d:"پلتفرم املاک که خریدار را بدون بازدید حضوری متقاعد می‌کند.", p:["ثبت آگهی ملک","پروفایل سازندگان و انبوه‌سازان","تصویر و ویدیوی ۳۶۰ درجه"]},
    en:{c:"Real Estate", t:"RealEstate — Listings with 360° Tours", s:"Property listings, developer profiles and 360° photos/videos.",
        d:"Real-estate platform that convinces buyers without an in-person visit.", p:["Property listings","Builder and developer profiles","360° images and video"]}},
  { cat:"web", icon:"🏨", imgs:["hotel-1"], src:"https://github.com/sadaf67/hotel-luxury",
    tags:["ASP.NET Core 8 MVC","Clean Architecture","EF Core","Identity"],
    fa:{c:"گردشگری", t:"HotelLuxury — رزرو و مدیریت هتل", s:"رزرو آنلاین اتاق و پنل مدیریت هتل.",
        d:"سامانهٔ رزرو هتل با چند کلیک.", p:["رزرو آنلاین اتاق","مدیریت اتاق‌ها و رزروها","پنل مدیریت هتل"]},
    en:{c:"Hospitality", t:"HotelLuxury — Hotel Booking & Management", s:"Online room booking and hotel admin panel.",
        d:"A few-clicks hotel booking system.", p:["Online room booking","Room and reservation management","Hotel admin panel"]}},
  { cat:"web", icon:"💅", imgs:["talia-1","talia-2"], src:"https://github.com/sadaf67/talia-beauty",
    tags:["ASP.NET Core 8 MVC","EF Core","Identity","SQL Server"],
    fa:{c:"زیبایی", t:"TaliaBeauty — کلینیک زیبایی و نوبت‌دهی آنلاین", s:"سایت دوزبانهٔ کلینیک زیبایی با موتور نوبت‌دهی آنلاین.",
        d:"وب‌سایت فارسی و انگلیسی کلینیک زیبایی که بعداً موتور نوبت‌دهی ۲۴ ساعته به آن اضافه شد.",
        p:["سایت فارسی و انگلیسی","معرفی خدمات و پرسنل","نوبت‌دهی آنلاین ۲۴ ساعته","پنل ادمین"]},
    en:{c:"Beauty", t:"TaliaBeauty — Beauty Clinic & Online Booking", s:"Bilingual beauty-clinic site with an online booking engine.",
        d:"Persian/English beauty-clinic website, later extended with a 24/7 booking engine.",
        p:["Persian and English site","Services and staff","24/7 online booking","Admin panel"]}},
  { cat:"web", icon:"💪", imgs:["gym-1"], src:"https://github.com/sadaf67/gym-management",
    tags:["ASP.NET Core 8 MVC","Clean Architecture","EF Core","Identity"],
    fa:{c:"ورزش", t:"سامانهٔ مدیریت باشگاه ورزشی", s:"مربیان و کلاس‌ها، فروش اشتراک، برنامهٔ تمرینی و تغذیه.",
        d:"باشگاهی که مثل یک اپ ورزشی حرفه‌ای مدیریت می‌شود.", p:["معرفی مربیان و کلاس‌ها","فروش اشتراک آنلاین","برنامهٔ تمرینی و تغذیه","پنل مدیریت"]},
    en:{c:"Fitness", t:"Gym Management System", s:"Coaches & classes, membership sales, workout and nutrition plans.",
        d:"Run a gym like a professional fitness app.", p:["Coaches and classes","Online membership sales","Workout and nutrition plans","Admin panel"]}},
  { cat:"web", icon:"💊", imgs:["pharmacy-1"], src:"https://github.com/sadaf67/pharmacy-system",
    tags:["ASP.NET Core 8 MVC","Clean Architecture","Hangfire","HealthChecks","Docker"],
    fa:{c:"سلامت", t:"سیستم هوشمند داروخانه", s:"داروخانهٔ آنلاین با ثبت و بررسی نسخه و پنل داروساز.",
        d:"داروخانهٔ آنلاین با کارهای زمان‌بندی‌شده در پس‌زمینه.", p:["داروخانهٔ آنلاین","ثبت و بررسی نسخه","پنل داروساز و پنل مدیریت","مدیریت بیماران","کارهای پس‌زمینه با Hangfire"]},
    en:{c:"Healthcare", t:"Smart Pharmacy System", s:"Online pharmacy with prescription upload/review and pharmacist panel.",
        d:"Online pharmacy with scheduled background jobs.", p:["Online pharmacy","Prescription submission and review","Pharmacist and admin panels","Patient management","Background jobs with Hangfire"]}},
  { cat:"web", icon:"🧠", imgs:["psytest-1"], src:"https://github.com/sadaf67/psy-test",
    tags:["ASP.NET Core 8 MVC","EF Core","Identity","SQL Server"],
    fa:{c:"سلامت", t:"روان‌آزما (PsyTest) — تست‌های روان‌شناسی", s:"تست‌های استاندارد MBTI، اضطراب و افسردگی بک و عزت‌نفس روزنبرگ.",
        d:"سامانهٔ برگزاری تست روان‌شناسی با تحلیل نتیجه.", p:["تست‌های استاندارد روان‌شناسی","نمایش نتیجه و تحلیل","حساب کاربری و سابقهٔ تست‌ها"]},
    en:{c:"Healthcare", t:"PsyTest — Psychological Tests", s:"Standard tests: MBTI, Beck anxiety/depression, Rosenberg self-esteem.",
        d:"Psychological testing platform with result analysis.", p:["Standardized psychological tests","Results and analysis","User accounts and test history"]}},
  { cat:"web", icon:"💰", imgs:["finance-1"], src:"https://github.com/sadaf67/finance-manager",
    tags:["ASP.NET Core 8 API","Clean Architecture","JWT","SQL Server"],
    fa:{c:"مالی", t:"Finance Manager — مدیریت مالی شخصی و خانوادگی", s:"چند کیف پول، بودجه‌بندی، هدف پس‌انداز، بدهی و تحلیل هزینه.",
        d:"وب‌سرویس مدیریت مالی با گزارش‌های تحلیلی.", p:["چند کیف پول و ثبت تراکنش","بودجه‌بندی و هدف پس‌انداز","مدیریت بدهی","گزارش مالیاتی و تحلیل هزینه‌ها"]},
    en:{c:"Finance", t:"Finance Manager — Personal & Family Finance", s:"Multiple wallets, budgets, savings goals, debts and spending analysis.",
        d:"Personal finance web service with analytical reports.", p:["Multiple wallets and transactions","Budgets and savings goals","Debt management","Tax reports and spending analysis"]}},
  { cat:"web", icon:"🚗", imgs:["auto24-1"], src:"https://github.com/sadaf67/auto24",
    tags:["ASP.NET Core 9","Modular Monolith","Next.js","TypeScript"],
    fa:{c:"خودرو", t:"Auto24 — سامانهٔ خدمات خودرو", s:"گاراژ شخصی خودرو، درخواست سرویس، استعلام قیمت و پشتیبانی.",
        d:"همهٔ کارهای خودرو در یک اپ، با معماری Modular Monolith.", p:["گاراژ شخصی خودرو","درخواست سرویس و استعلام قیمت","بخش پشتیبانی","بخش پرداخت"]},
    en:{c:"Automotive", t:"Auto24 — Car Services Platform", s:"Personal garage, service requests, price quotes and support.",
        d:"Everything about your car in one app, built as a Modular Monolith.", p:["Personal car garage","Service requests and quotes","Support section","Payments module"]}},
  { cat:"web", icon:"🍱", imgs:[], link:"https://apadanafood.ir", live:true,
    tags:["ASP.NET Core MVC","EF Core","Identity","SQL Server"],
    fa:{c:"پروژهٔ مشتری", t:"آپادانا — سامانهٔ رزرو غذای سازمانی", s:"رزرو و تحویل غذای کارکنان با نقش‌های مختلف و گزارش‌گیری.",
        d:"سامانهٔ رزرو غذا برای کارکنان یک سازمان (apadanafood.ir).", p:["رزرو و تحویل غذای کارکنان","نقش‌های مدیر ارشد، ادمین، گزارش‌گیر، صندوق‌دار و کاربر","گزارش‌گیری"]},
    en:{c:"Client Project", t:"Apadana — Corporate Meal Reservation", s:"Staff meal booking and delivery with multiple roles and reports.",
        d:"Meal reservation system for an organization's staff (apadanafood.ir).", p:["Staff meal reservation and delivery","Super-admin, admin, reporter, cashier and user roles","Reporting"]}},
  { cat:"web", icon:"🤝", imgs:[],
    tags:["ASP.NET Core 8 MVC","Clean Architecture","Hangfire","SQL Server"],
    fa:{c:"خیریه", t:"پویش یشوا — سایت خیریه (دوزبانه)", s:"امانت تجهیزات پزشکی، صف درخواست کمک و ورود بدون رمز.",
        d:"سایت فارسی و انگلیسی یک مؤسسهٔ خیریه.", p:["امانت تجهیزات پزشکی","صف درخواست کمک مالی","ورود با کد یک‌بارمصرف","فارسی و انگلیسی"]},
    en:{c:"Charity", t:"Pouyesh Yeshua — Charity Website (bilingual)", s:"Medical equipment lending, aid-request queue and passwordless login.",
        d:"Persian/English website for a charity.", p:["Medical equipment lending","Financial-aid request queue","One-time-code login","Persian and English"]}},
  { cat:"web", icon:"💌", imgs:["wedding-1"], src:"https://github.com/sadaf67/wedding-invitation",
    tags:["ASP.NET Core 9 MVC","Clean Architecture","EF Core","SQLite"],
    fa:{c:"مناسبت", t:"کارت دعوت دیجیتال عروسی", s:"صفحهٔ اختصاصی هر عروسی با تأیید حضور مهمانان (RSVP).",
        d:"کارت دعوتی که مهمان‌ها یادشان نمی‌رود.", p:["صفحهٔ اختصاصی برای هر عروسی","اطلاعات زوج، زمان و مکان","تأیید حضور مهمانان","پنل ادمین"]},
    en:{c:"Events", t:"Digital Wedding Invitation", s:"A dedicated page per wedding with guest RSVP.",
        d:"An invitation guests won't forget.", p:["Dedicated page per wedding","Couple, time and venue details","Guest RSVP","Admin panel"]}},
  { cat:"web", icon:"🎵", imgs:[], src:"https://github.com/sadaf67/music-stream",
    tags:["ASP.NET Core 8 MVC","EF Core","Identity","SQLite"],
    fa:{c:"سرگرمی", t:"MusicStream — پلتفرم پخش موسیقی", s:"انتشار آلبوم توسط هنرمند، پخش آنلاین، لایک و پلی‌لیست.",
        d:"پلتفرم پخش آنلاین موسیقی.", p:["انتشار آلبوم و ترک توسط هنرمندان","پخش آنلاین، لایک و دنبال‌کردن","ساخت پلی‌لیست"]},
    en:{c:"Entertainment", t:"MusicStream — Music Streaming Platform", s:"Artists publish albums; users stream, like and build playlists.",
        d:"Online music streaming platform.", p:["Artists publish albums and tracks","Streaming, likes and follows","Playlists"]}},
  { cat:"web", icon:"✈️", imgs:["simorgh-1"], src:"https://github.com/sadaf67/simorgh-travel",
    tags:["Node.js","Express","SQLite","Three.js","PWA"],
    fa:{c:"گردشگری", t:"سیمرغ سفر — فروش تور با ظرفیت لحظه‌ای", s:"فروش آنلاین تور با ظرفیت لحظه‌ای صندلی، پنل آژانس‌ها و کرهٔ سه‌بعدی مقاصد.",
        d:"مارکت‌پلیس فروش تور برای آژانس‌های مسافرتی؛ هر آژانس پنل جدا دارد و تورهایش پس از تأیید مدیر منتشر می‌شود.",
        p:["ظرفیت لحظه‌ای صندلی برای هر حرکت و نگه‌داشتن موقت صندلی","پنل آژانس‌ها با دسترسی فقط به دادهٔ خودشان، کمیسیون و تسویه","کرهٔ سه‌بعدی مقاصد با Three.js","قابل نصب روی گوشی (PWA) و تست‌های خودکار"]},
    en:{c:"Travel", t:"Simorgh Travel — Tour Sales with Live Capacity", s:"Online tour booking with live seat capacity, agency panels and a 3D destination globe.",
        d:"A tour marketplace for travel agencies; each agency has its own panel and tours go live after admin review.",
        p:["Live seat capacity per departure with temporary seat holds","Agency panels scoped to their own data, commissions and payouts","3D destination globe with Three.js","Installable PWA with automated tests"]}},
  { cat:"web", icon:"💇", imgs:["araye-1"],
    tags:["Node.js","Express","SQLite","SPA"],
    fa:{c:"زیبایی", t:"آرایه — نوبت‌دهی آنلاین سالن زیبایی", s:"رزرو چندمرحله‌ای با ساعت خالی واقعی، نگه‌داشتن نوبت، لیست انتظار و پنل پرسنل.",
        d:"سامانهٔ نوبت‌دهی کامل برای سالن زیبایی، از انتخاب خدمت و آرایشگر تا یادآوری پیامکی و گزارش پورسانت.",
        p:["ویزارد ۴ مرحله‌ای: چند خدمت، انتخاب آرایشگر و ساعت خالی واقعی","ورود با OTP و پرداخت بیعانه","نگه‌داشتن ساعت، لغو و جابه‌جایی با مهلت و لیست انتظار","تقویم ستونی پنل مدیریت، پنل پرسنل و گزارش پورسانت"]},
    en:{c:"Beauty", t:"Araye — Online Salon Booking", s:"Multi-step booking with real free slots, slot holds, a waiting list and a staff panel.",
        d:"A complete booking system for a beauty salon, from choosing services and stylist to SMS reminders and commission reports.",
        p:["4-step wizard: multiple services, stylist choice and real free slots","OTP login and deposit payment","Slot holds, cancel/reschedule windows and a waiting list","Column calendar admin panel, staff panel and commission reports"]}},
  { cat:"rt", icon:"🎲", imgs:["sicbo-1","sicbo-2","sicbo-3","sicbo-4"], src:"https://github.com/sadaf67/sicbo-live",
    tags:["ASP.NET Core 9","SignalR","React","LiveKit","WebRTC","PWA"],
    fa:{c:"بازی زنده", t:"SicBo Live — بازی تاس با پخش زنده", s:"میز ۱۱۸ خانه‌ای، دیلر با ویدیو زنده، تایمر دور و تسویهٔ لحظه‌ای؛ فقط ژتون مجازی.",
        d:"بازی گروهی تاس با دیلر و پخش زندهٔ ویدیو و صدا؛ هستهٔ مشترکی که بقیهٔ بازی‌های آنلاین روی آن ساخته شدند.",
        p:["میز کامل ۱۱۸ خانه با کشیدن و رها کردن ژتون","ویدیو و صدای زنده با LiveKit و چت عمومی و خصوصی","تایمر دور، انیمیشن تکان دادن تاس و روشن شدن خانه‌های برنده","کیف پول ژتون مجازی، درخواست ژتون از دیلر با اعلان و آلارم","یک نشست فعال برای هر حساب، اشتراک با تأیید ادمین، قابل نصب (PWA)"]},
    en:{c:"Live Game", t:"SicBo Live — Live-Streamed Dice Game", s:"118-spot table, live-video dealer, round timer and instant settlement; virtual tokens only.",
        d:"A group dice game with a live dealer over video and audio — the shared core the other live games were built on.",
        p:["Full 118-spot table with drag-and-drop chips","Live video/audio via LiveKit, public and private chat","Round timer, dice-shaker animation and lit-up winning spots","Virtual-token wallet, token requests to the dealer with alerts","Single active session per account, admin-approved subscriptions, installable PWA"]}},
  { cat:"rt", icon:"🃏", imgs:["poker-1"],
    tags:["ASP.NET Core 9","SignalR","React","LiveKit"],
    fa:{c:"بازی زنده", t:"Poker Live — پوکر آنلاین", s:"میز پوکر چندنفره به‌صورت زنده با ویدیو و صدا؛ فقط ژتون مجازی.",
        d:"پوکر چندنفره روی هستهٔ مشترک بازی‌های زنده.", p:["میز چندنفره و همگام‌سازی لحظه‌ای","ویدیو، صدا و چت زنده","کیف پول ژتون مجازی و پنل ادمین"]},
    en:{c:"Live Game", t:"Poker Live — Online Poker", s:"Live multiplayer poker table with video and audio; virtual tokens only.",
        d:"Multiplayer poker on the shared live-game core.", p:["Multiplayer table with real-time sync","Live video, audio and chat","Virtual-token wallet and admin panel"]}},
  { cat:"rt", icon:"♞", imgs:["chess-1"], src:"https://github.com/sadaf67/chess-live",
    tags:["ASP.NET Core 9","SignalR","React","LiveKit"],
    fa:{c:"بازی زنده", t:"Chess Live — شطرنج آنلاین", s:"شطرنج دونفره با قوانین کامل، اعتبارسنجی حرکت در سرور و ویدیو زنده.",
        d:"بازی شطرنج دونفره با تمام قوانین و پایان‌بندی‌ها.", p:["قوانین کامل شطرنج و اعتبارسنجی حرکت سمت سرور","تشخیص پایان بازی","ویدیو، صدا و چت بین دو بازیکن"]},
    en:{c:"Live Game", t:"Chess Live — Online Chess", s:"Two-player chess with full rules, server-side move validation and live video.",
        d:"Two-player chess with complete rules and game-end detection.", p:["Full chess rules with server-side move validation","Game-end detection","Live video, audio and chat between players"]}},
  { cat:"rt", icon:"♠", imgs:["hokm-1"],
    tags:["ASP.NET Core 9","SignalR","React","LiveKit"],
    fa:{c:"بازی زنده", t:"HokmLive — حکم آنلاین", s:"بازی کارتی حکم برای چهار نفر در دو تیم، به‌صورت زنده.",
        d:"حکم چهارنفره با تعیین حکم و دست‌های بلادرنگ.", p:["چهار نفر در دو تیم","تعیین حکم و بازی دست‌به‌دست به‌صورت بلادرنگ","ویدیو، صدا و چت زنده"]},
    en:{c:"Live Game", t:"HokmLive — Online Hokm", s:"The Persian card game Hokm for four players in two teams, live.",
        d:"Four-player Hokm with trump calling and real-time tricks.", p:["Four players in two teams","Trump calling and real-time trick play","Live video, audio and chat"]}},
  { cat:"rt", icon:"🎲", imgs:["nard-1"], src:"https://github.com/sadaf67/backgammon-live",
    tags:["ASP.NET Core 9","SignalR","React","LiveKit"],
    fa:{c:"بازی زنده", t:"TakhteNard — تخته‌نرد آنلاین", s:"تخته‌نرد یک‌به‌یک با موتور کامل قوانین و ویدیو و صدا بین دو بازیکن.",
        d:"تخته‌نرد دونفره با حرکت مهره‌ها و تاس به‌صورت زنده.", p:["موتور کامل قوانین تخته‌نرد","حرکت مهره و تاس به‌صورت بلادرنگ","ویدیو و صدا بین دو بازیکن"]},
    en:{c:"Live Game", t:"TakhteNard — Online Backgammon", s:"One-on-one backgammon with a full rules engine and live video between players.",
        d:"Two-player backgammon with real-time checker moves and dice.", p:["Full backgammon rules engine","Real-time checker moves and dice","Video and audio between the two players"]}},
  { cat:"rt", icon:"🔴", imgs:["ludo-1"],
    tags:["ASP.NET Core 9","SignalR","React","LiveKit"],
    fa:{c:"بازی زنده", t:"منچ آنلاین", s:"منچ چندنفره به‌صورت زنده با ویدیو، صدا و چت.",
        d:"بازی منچ چندنفره روی هستهٔ مشترک بازی‌های زنده.", p:["بازی چندنفره و همگام‌سازی لحظه‌ای","ویدیو، صدا و چت زنده","پنل ادمین و مدیریت اشتراک"]},
    en:{c:"Live Game", t:"Ludo Live — Online Ludo", s:"Live multiplayer Ludo with video, audio and chat.",
        d:"Multiplayer Ludo on the shared live-game core.", p:["Multiplayer with real-time sync","Live video, audio and chat","Admin and subscription panel"]}},
  { cat:"rt", icon:"🐍", imgs:["snake-1"], src:"https://github.com/sadaf67/snakes-and-ladders",
    tags:["ASP.NET Core 9","SignalR","React","LiveKit"],
    fa:{c:"بازی زنده", t:"مار و پلهٔ آنلاین", s:"مار و پله چندنفره با قوانین استاندارد و موتور بازی سمت سرور.",
        d:"بازی مار و پلهٔ چندنفره به‌صورت زنده.", p:["قوانین استاندارد و موتور بازی سمت سرور","چندنفره و بلادرنگ","ویدیو، صدا و چت زنده"]},
    en:{c:"Live Game", t:"Snakes & Ladders Live", s:"Multiplayer snakes and ladders with standard rules and a server-side engine.",
        d:"Live multiplayer snakes and ladders.", p:["Standard rules with a server-side engine","Multiplayer, real-time","Live video, audio and chat"]}},
  { cat:"rt", icon:"♣", imgs:["pasur-1"],
    tags:["ASP.NET Core 9","SignalR","React","LiveKit"],
    fa:{c:"بازی زنده", t:"PasurLive — پاسور آنلاین", s:"بازی کارتی پاسور به‌صورت زنده با ویدیو و چت.",
        d:"پاسور آنلاین روی هستهٔ مشترک بازی‌های زنده.", p:["قوانین پاسور و جمع کردن کارت‌ها","بازی بلادرنگ چندنفره","ویدیو، صدا و چت زنده"]},
    en:{c:"Live Game", t:"PasurLive — Online Pasur", s:"The Persian card game Pasur, live with video and chat.",
        d:"Online Pasur on the shared live-game core.", p:["Pasur rules and card capturing","Real-time multiplayer play","Live video, audio and chat"]}},
  { cat:"rt", icon:"🎥", imgs:["hammeet-1"], src:"https://github.com/sadaf67/hammeet",
    tags:["ASP.NET Core 8","React","TypeScript","LiveKit"],
    fa:{c:"جلسهٔ آنلاین", t:"هم‌دیدار — جلسه و کلاس آنلاین", s:"جلسه و کلاس تصویری و صوتی دوزبانه با WebRTC.",
        d:"پلتفرم جلسات آنلاین فارسی و انگلیسی.", p:["تماس تصویری و صوتی گروهی","رابط فارسی و انگلیسی","معماری تمیز"]},
    en:{c:"Video Meetings", t:"HamMeet — Online Meetings & Classes", s:"Bilingual video and audio meetings over WebRTC.",
        d:"Online meeting platform in Persian and English.", p:["Group video & audio calls","Persian and English UI","Clean Architecture"]}},
  { cat:"ai", icon:"🤖", imgs:["visitor-1"], src:"https://github.com/sadaf67/visitor-platform",
    tags:["ASP.NET Core 8","Next.js","FastAPI","Claude API","Redis","Docker"],
    fa:{c:"هوش مصنوعی", t:"ویزیتور — پلتفرم فریلنسینگ هوشمند", s:"تطبیق پروژه و فریلنسر با هوش مصنوعی و پرداخت امانی.",
        d:"پلتفرم فریلنسینگ با میکروسرویس پایتون و هوش مصنوعی.", p:["تطبیق هوشمند پروژه و فریلنسر","جمع‌آوری خودکار پروژه‌ها","بازاریابی با ربات تلگرام","کیف پول و پرداخت امانی (Escrow)"]},
    en:{c:"AI", t:"Visitor — Smart Freelancing Platform", s:"AI matching of projects and freelancers with escrow payments.",
        d:"Freelancing platform with a Python microservice and AI.", p:["AI project/freelancer matching","Automatic project scraping","Telegram-bot marketing","Wallet and escrow payments"]}},
  { cat:"ai", icon:"📞", imgs:["phone-1"],
    tags:["ASP.NET Core 9","Twilio","Whisper","GPT","ElevenLabs"],
    fa:{c:"ربات و دستیار", t:"AIPhoneAssistant — دستیار تلفنی هوش مصنوعی", s:"پاسخ‌گویی خودکار به تماس‌های واقعی تلفنی با صدای طبیعی فارسی.",
        d:"دستیار تلفنی که برای هر صنف از پنل و بدون کدنویسی ساخته می‌شود.", p:["پاسخ به تماس واقعی با صدای طبیعی فارسی","ساخت دستیار برای کلینیک، رستوران، املاک و … از پنل","پشتیبانی از چند کسب‌وکار"]},
    en:{c:"Bots & Assistants", t:"AIPhoneAssistant — AI Phone Assistant", s:"Answers real phone calls automatically in a natural Persian voice.",
        d:"A phone assistant configured per business type from a panel, no code needed.", p:["Answers real calls with a natural Persian voice","Assistants for clinics, restaurants, real estate… from the panel","Multi-business support"]}},
  { cat:"ai", icon:"💬", imgs:["whatsapp-1"], src:"https://github.com/sadaf67/whatsapp-ai-assistant",
    tags:["Node.js","Next.js","Prisma","Tailwind"],
    fa:{c:"ربات و دستیار", t:"دستیار هوشمند واتساپ برای کسب‌وکار", s:"پاسخ خودکار به مشتریان در واتساپ با پنل وب برای خدمات و سوالات متداول.",
        d:"ربات واتساپ با پنل مدیریت محتوا.", p:["پاسخ خودکار به پیام مشتریان","پنل وب برای تعریف خدمات و سوالات متداول"]},
    en:{c:"Bots & Assistants", t:"WhatsApp Business Assistant", s:"Auto-replies to customers on WhatsApp with a web panel for services and FAQs.",
        d:"A WhatsApp bot with a content-management panel.", p:["Automatic replies to customer messages","Web panel for services and FAQs"]}},
  { cat:"ai", icon:"📸", imgs:["insta-1"], src:"https://github.com/sadaf67/insta-bot",
    tags:[".NET 9","Instagram Graph API","Claude","OpenAI","Gemini"],
    fa:{c:"ربات و دستیار", t:"InstaBot — ربات اینستاگرام", s:"پاسخ خودکار به دایرکت و کامنت با هوش مصنوعی یا کلمات کلیدی، با API رسمی متا.",
        d:"ربات اینستاگرام برای اکانت‌های Business و Creator.", p:["پاسخ خودکار به دایرکت و کامنت","پاسخ با هوش مصنوعی یا بر اساس کلمهٔ کلیدی","API رسمی متا (Instagram Graph API)"]},
    en:{c:"Bots & Assistants", t:"InstaBot — Instagram Bot", s:"AI or keyword auto-replies to DMs and comments via Meta's official API.",
        d:"Instagram bot for Business and Creator accounts.", p:["Auto-replies to DMs and comments","AI-powered or keyword-based replies","Official Meta Instagram Graph API"]}},
  { cat:"ai", icon:"🧠", imgs:["tgai-1"],
    tags:[".NET 9 Worker Service","Telegram.Bot","Claude","OpenAI","Gemini"],
    fa:{c:"ربات و دستیار", t:"ربات تلگرام هوش مصنوعی چندمدلی", s:"پاسخ با Claude، OpenAI، Gemini یا پاسخ ثابت؛ تعویض مدل با یک دستور.",
        d:"ربات تلگرام با چند موتور هوش مصنوعی.", p:["پشتیبانی از Claude، OpenAI و Gemini","تعویض مدل با یک دستور","حالت پاسخ‌های ثابت"]},
    en:{c:"Bots & Assistants", t:"Multi-Model AI Telegram Bot", s:"Replies with Claude, OpenAI, Gemini or canned answers; switch models with one command.",
        d:"A Telegram bot backed by several AI engines.", p:["Claude, OpenAI and Gemini support","Switch models with a single command","Canned-reply mode"]}},
  { cat:"ai", icon:"🧾", imgs:["tgshop-1"],
    tags:["Node.js","Telegraf","SQLite","systemd"],
    fa:{c:"ربات و دستیار", t:"ربات تلگرام فروش اشتراک", s:"انتخاب محصول و پلن، ارسال رسید، تأیید ادمین و ساخت خودکار حساب کاربری.",
        d:"ربات سفارش اشتراک بازی‌ها که روی سرور اختصاصی اجرا می‌شود.", p:["انتخاب محصول و پلن اشتراک","ارسال رسید توسط مشتری و تأیید یا رد با دکمه برای ادمین","ساخت خودکار حساب کاربری پس از تأیید","اجرا به‌صورت سرویس systemd روی VPS"]},
    en:{c:"Bots & Assistants", t:"Subscription Sales Telegram Bot", s:"Pick a product and plan, upload a receipt, admin approval and automatic account creation.",
        d:"An order bot for game subscriptions, running on a dedicated server.", p:["Product and plan selection","Receipt upload with inline approve/reject for the admin","Automatic account provisioning after approval","Runs as a systemd service on a VPS"]}},
  { cat:"ai", icon:"📝", imgs:["raahbord-1"],
    tags:["Python","FastAPI","Ollama","ComfyUI","Telegram API"],
    fa:{c:"ربات و دستیار", t:"ربات تولید و انتشار محتوا", s:"از یک موضوع، متن، عکس و هشتگ می‌سازد و خودکار در تلگرام منتشر می‌کند؛ با مدل‌های محلی.",
        d:"ربات تولید محتوا با مدل زبانی و تصویرساز محلی و رابط وب.", p:["تولید متن با مدل محلی (Ollama)","ساخت تصویر پست و استوری با ComfyUI روی GPU","انتشار خودکار در کانال تلگرام","رابط وب با FastAPI و ۵۶ تست خودکار"]},
    en:{c:"Bots & Assistants", t:"Content Generation & Publishing Bot", s:"Turns a topic into text, images and hashtags and auto-posts to Telegram, using local models.",
        d:"A content bot with a local LLM, local image generation and a web UI.", p:["Text generation with a local model (Ollama)","Post and story images with ComfyUI on GPU","Automatic publishing to a Telegram channel","FastAPI web UI and 56 automated tests"]}},
  { cat:"ai", icon:"🛒", imgs:["abaj-1"],
    tags:["Python","Serper API","Excel","Fuzzy Matching"],
    fa:{c:"پروژهٔ مشتری", t:"ربات پیدا کردن عکس محصول", s:"برای هزاران محصول فروشگاه، عکس مناسب پیدا و با شناسهٔ محصول ذخیره می‌کند.",
        d:"ربات پایتونی برای تکمیل عکس محصولات یک هایپرمارکت آنلاین.", p:["خواندن فهرست محصولات از اکسل","جستجوی تصویر و تطبیق هوشمند نام و وزن","صف کار با قابلیت ادامه و احترام به محدودیت منابع","گزارش اکسل و صفحهٔ بازبینی HTML"]},
    en:{c:"Client Project", t:"Product Image Finder Bot", s:"Finds the right photo for thousands of store products and saves it by product ID.",
        d:"A Python bot that fills in missing product photos for an online hypermarket.", p:["Reads the product list from Excel","Image search with smart name/weight matching","Resumable work queue that respects rate limits","Excel report and HTML review page"]}},
  { cat:"ai", icon:"🔎", imgs:["lead-1"], src:"https://github.com/sadaf67/webdesign-lead-bot",
    tags:["Python","Telegram API","Web Scraping"],
    fa:{c:"ربات و دستیار", t:"ربات جذب مشتری طراحی سایت", s:"آگهی‌های دیوار و شیپور و پیام‌های تلگرام را رصد می‌کند و مشتری بالقوه را فوری خبر می‌دهد.",
        d:"ربات پیدا کردن افرادی که دنبال طراح سایت هستند.", p:["رصد آگهی‌های دیوار و شیپور","رصد پیام‌های تلگرام","اطلاع‌رسانی فوری در تلگرام"]},
    en:{c:"Bots & Assistants", t:"Web-Design Lead Finder Bot", s:"Watches Divar, Sheypoor and Telegram for people looking for a web designer and alerts instantly.",
        d:"A bot that finds people looking for a website developer.", p:["Monitors Divar and Sheypoor listings","Monitors Telegram messages","Instant Telegram notifications"]}},
  { cat:"ai", icon:"📈", imgs:["goldea-1"],
    tags:["MQL5","MetaTrader 5","Python","Backtesting"],
    fa:{c:"ربات معامله‌گر", t:"GoldEngine — ربات معامله‌گر طلا (MT5)", s:"اکسپرت MetaTrader 5 با تمرکز بر مدیریت ریسک و چارچوب بک‌تست و ممیزی مستقل.",
        d:"ربات معامله‌گر XAUUSD همراه با ابزارهای ممیزی و آزمون؛ بدون ادعای سود.", p:["توقف خودکار با افت سرمایه و کلید توقف اضطراری","فیلتر اخبار و کنترل حد ضرر","موتور ماژولار استراتژی با تست برابری نسخه‌ها","چارچوب بک‌تست پایتون با داده‌های جداشده برای ارزیابی صادقانه"]},
    en:{c:"Trading Bot", t:"GoldEngine — Gold Trading EA (MT5)", s:"A MetaTrader 5 expert advisor focused on risk control, with an independent backtest/audit framework.",
        d:"An XAUUSD trading EA with audit and testing tooling; no profit claims.", p:["Equity drawdown halt and emergency kill switch","News filter and stop-loss checks","Modular strategy engine with version parity tests","Python backtest framework with sealed data for honest evaluation"]}},
  { cat:"ai", icon:"✨", imgs:["aiiran-1"], src:"https://github.com/sadaf67/ai-services",
    tags:["ASP.NET Core 8 MVC","Clean Architecture","Claude API","SQL Server"],
    fa:{c:"هوش مصنوعی", t:"هوش مصنوعی ایران — پلتفرم خدمات AI", s:"معرفی و فروش خدمات هوش مصنوعی و تولید محتوا با Claude.",
        d:"پلتفرم خدمات هوش مصنوعی که مستقیم با Claude یکپارچه شده است.", p:["تولید محتوا با هوش مصنوعی","معرفی و فروش خدمات AI","پنل کاربری و مدیریت"]},
    en:{c:"AI", t:"AI Iran — AI Services Platform", s:"Selling AI services and AI content generation with Claude.",
        d:"An AI services platform integrated directly with Claude.", p:["AI content generation","AI service catalogue and sales","User and admin panels"]}},
  { cat:"other", icon:"🖥️", imgs:["storemanager-1"], src:"https://github.com/sadaf67/store-manager",
    tags:["WPF",".NET 8","EF Core","SQL Server"],
    fa:{c:"نرم‌افزار دسکتاپ", t:"StoreManager و نرم‌افزار مدیریت رستوران (ویندوز)", s:"صندوق فروش، انبارداری و مدیریت رستوران بدون نیاز به اینترنت.",
        d:"دو نرم‌افزار دسکتاپ ویندوز با WPF برای مغازه‌ها و رستوران‌ها.",
        p:["صندوق فروش (POS) و انبارداری","معماری لایه‌ای Models / DAL / BLL / UI","مدیریت رستوران روی کامپیوتر، بدون اینترنت و هاست"]},
    en:{c:"Desktop Software", t:"StoreManager & Restaurant Manager (Windows)", s:"Point of sale, inventory and restaurant management — fully offline.",
        d:"Two WPF Windows desktop apps for small shops and restaurants.",
        p:["Point of sale (POS) and inventory","Layered Models / DAL / BLL / UI architecture","Offline restaurant management, no hosting needed"]}},
  { cat:"other", icon:"🎬", imgs:[], src:"https://github.com/sadaf67/remotion-animations",
    tags:["Remotion 4","React 19","TypeScript","Node.js","Puppeteer"],
    fa:{c:"محتوا و ویدیو", t:"استودیوی ویدیو با کد و پکیج‌های تبلیغاتی", s:"ساخت تیزر، اینترو، پست اینستاگرام و بنر چاپی به‌صورت برنامه‌نویسی‌شده.",
        d:"ابزارهای تولید خودکار محتوای تبلیغاتی برای پروژه‌ها.",
        p:["تیزر، اینترو و بنر متحرک با Remotion و خروجی MP4","پست ۱۰۸۰×۱۰۸۰ و استوری برای هر پروژه","ساخت خودکار فلایر و بنر چاپی با Puppeteer"]},
    en:{c:"Content & Video", t:"Code-driven Video Studio & Promo Kits", s:"Programmatic teasers, intros, Instagram posts and print banners.",
        d:"Tooling that auto-generates promotional content for projects.",
        p:["Teasers, intros and motion banners with Remotion (MP4)","1080×1080 posts and stories per project","Automated flyers and print banners with Puppeteer"]}},
  { cat:"work", icon:"🛒", imgs:[],
    tags:["ASP.NET Core","React","Redux","RabbitMQ","Service Broker","SignalR"],
    fa:{c:"عصر دانش", t:"فروشگاه اینترنتی جامع (EShop)", s:"سبد خرید، سفارش، گزارش‌گیری، حسابداری و درگاه پرداخت.",
        d:"طراحی و توسعهٔ فروشگاه اینترنتی در شرکت عصر دانش با نقش Senior Full Stack.",
        p:["ارتباط بین سرویس‌ها با Service Broker و RabbitMQ","اعلان بلادرنگ با SignalR","احراز هویت با JWT، Identity، OAuth2 و reCAPTCHA","تست واحد و EF Core"]},
    en:{c:"AsreDanesh", t:"Full-featured E-Shop", s:"Cart, ordering, reporting, accounting and payments.",
        d:"Designed and built an e-commerce platform at AsreDanesh as Senior Full Stack developer.",
        p:["Service Broker and RabbitMQ messaging","Real-time notifications with SignalR","JWT, Identity, OAuth2 and reCAPTCHA","Unit tests and EF Core"]}},
  { cat:"work", icon:"🏥", imgs:[],
    tags:["React","ASP.NET Core","SQL Server","WCF","Cryptography"],
    fa:{c:"عصر دانش", t:"سامانهٔ مدیریت درمان و کلینیک‌های بیمارستان", s:"مدیریت کلینیک‌ها و خدمات درمانی با امنیت و رمزنگاری داده‌ها.",
        d:"وب‌سایت پزشکی برای مدیریت کلینیک‌های بیمارستان و سامانهٔ جامع یکپارچهٔ کلینیک.",
        p:["مدل‌سازی دیتابیس در SQL Server و EF Core","رمزنگاری اطلاعات بیماران","سوکت، TCP/IP و WCF","پلتفرم آموزش آنلاین و سامانهٔ تحویل کالا"]},
    en:{c:"AsreDanesh", t:"Hospital Clinics & Healthcare System", s:"Managing hospital clinics and services with secure, encrypted data.",
        d:"Medical web app for hospital clinics plus an integrated clinic system.",
        p:["SQL Server data modeling with EF Core","Encryption of patient data","Sockets, TCP/IP and WCF","Also: e-learning platform and delivery system"]}}
];

// ===== متن‌های انگلیسی (متن فارسی از خود HTML خوانده می‌شود) =====
const EN = {
  brand:"Sadaf Kohan", m1:"Home", m2:"Services", m3:"About", m4:"Skills", m5:"Projects", m6:"Contact",
  name:"Sadaf Kohan Ghadosh", heroH:"Designing and building scalable web applications — from database to user interface",
  cta1:"View projects", cta2:"Work with me", expN:"4+", exp:"years experience",
  cap1:"Back-End with ASP.NET Core", cap2:"Front-End with React & Angular", cap3:"Python & Django REST", cap4:"Architecture, Databases & DevOps",
  srvH:"What I offer", s1h:"Web Application Development", s1p:"Enterprise systems, e-commerce and admin panels with ASP.NET Core, Django and modern front-ends.",
  s2h:"API & Back-End Design", s2p:"Secure RESTful APIs with JWT and Identity, Clean Architecture, microservices and RabbitMQ messaging.",
  s3h:"Real-time & AI Systems", s3p:"Live features with SignalR and WebRTC, plus AI integrations for bots and automated assistants.",
  abH:"About & career path",
  ab1:"I'm Sadaf Kohan Ghadosh, a full-stack developer with a B.Sc. in Software Engineering. For 4+ years I've been building real-world systems — e-commerce with cart, accounting and payments, hospital and clinic platforms, e-learning sites and live multiplayer games.",
  ab2:"I focus on clean code, maintainable architecture and on-time, high-quality delivery. I live in Iran and I'm available for remote work with local and international teams.",
  quote:"“Good software works today and is easy to extend tomorrow.”",
  t1y:"2006–2010", t1:"B.Sc. Software Engineering — Jahad University, Shiraz (GPA 17/20)",
  t2y:"Early career", t2:"Built a startup delivery system and a private-clinic management system with ASP.NET MVC",
  t3y:"2022 – Present", t3:"Senior Full Stack Developer at AsreDanesh — e-shop, medical platform, e-learning",
  t4y:"Today", t4:"Freelance: restaurant ordering, business directory, live games, AI bots and a 3D store",
  fH:"Core skills", f1h:"Back-End & .NET", f1p:"Services and web apps with C# and ASP.NET Core, Clean Architecture, authentication and real-time communication.",
  f2h:"Front-End", f2p:"Interactive UIs, state management and reusable components.",
  f3h:"Python & AI", f3p:"APIs with Django REST Framework and FastAPI, Telegram/Instagram bots and LLM integrations.",
  f4h:"Data, Architecture & DevOps", f4p:"Database modeling, design patterns, message queues, containers and deployment on Linux and Windows servers.",
  pH:"How we work — 4 phases", p1h:"Requirements", p1p:"Understand the business, define roles and features, estimate time.",
  p2h:"Architecture & Database", p2p:"Design the data model and API and pick the right stack for the scale.",
  p3h:"Build & Test", p3p:"Incremental delivery with interim releases and automated tests.",
  p4h:"Deploy & Support", p4p:"Hosting or server setup, domain and SSL, and post-launch support.",
  avail:"Currently accepting new projects and remote positions",
  wH:"Projects & selected work", fa:"All", fw:"Web & Systems", fr:"Real-time & Games", fai:"AI & Bots", fot:"Desktop & Content", fwk:"Company work",
  cH:"Get in touch", cL:"For remote positions, freelance projects or consulting, reach me through any of these channels.",
  c1s:"WhatsApp", c1b:"Direct message", c1e:"Send message", c2s:"Telegram", c2b:"Quick chat", c2e:"Open Telegram",
  c3b:"Code & projects", c3e:"View GitHub", c4s:"Email", c4b:"Official email", c4e:"Send email",
  cv:"Download résumé (PDF)"
};
// English overrides / additions for the static page (Persian text lives in index.html)
Object.assign(EN, {
  skip:"Skip to main content", role:"Full Stack Developer", portraitAlt:"Photo of Sadaf Kohan Ghadosh",
  k0:"Full Stack Developer • Remote ready", k1:"What I do", k2:"About me", k3:"Core skills", k4:"How I work", k5:"Selected work", k6:"Let's talk",
  cta1:"View my work", cta2:"Work with me", cta3:"Résumé (PDF)",
  st1n:"4+", st1:"years of development", st2n:"50+", st2:"projects delivered", st3n:"25+", st3:"technologies & tools",
  st4n:"Remote", st4:"open to international teams", statsLabel:"Career summary",
  t3y:"2022 – 2025", t3:"Senior Full Stack Developer at AsreDanesh — e-shop, medical platform, e-learning",
  t4y:"2025 – Present", t4:"Freelance Full Stack Developer: restaurant ordering, business directory, live games, AI bots and a 3D store",
  ph1:"Phase 1", ph2:"Phase 2", ph3:"Phase 3", ph4:"Phase 4",
  wL:"Open any card for details, screenshots and — where available — the live site or source code.",
  filterLabel:"Filter projects", empty:"No projects in this category.",
  c5b:"Professional profile", c5e:"View LinkedIn",
  loc:"Shiraz, Iran — working remotely with local and international teams", cv:"Download résumé (PDF)"
});

const UI = {
  fa:{more:"جزئیات و گالری ←", live:"آنلاین", site:"مشاهدهٔ سایت", source:"سورس‌کد در GitHub", pics:"عکس", close:"بستن", photo:"عکس",
      menuOpen:"باز کردن منو", menuClose:"بستن منو", menuLabel:"منوی اصلی", theme:"تغییر تم روشن و تیره", social:"شبکه‌های اجتماعی",
      langLabel:" — Switch to English", langText:"EN", shown:n => `${n} پروژه نمایش داده می‌شود`,
      title:"صدف کهن قادش | توسعه‌دهندهٔ فول‌استک ASP.NET Core و React",
      desc:"پورتفولیوی صدف کهن قادش، توسعه‌دهندهٔ فول‌استک ASP.NET Core، React، Angular، Next.js و Python/Django با بیش از ۴ سال تجربه و +۵۰ پروژه؛ آمادهٔ همکاری دورکاری و فریلنس.",
      marquee:["+۴ سال توسعهٔ فول‌استک","+۵۰ پروژهٔ وب، بازی و ربات","سامانه‌های پزشکی و فروشگاهی","SignalR و WebRTC بلادرنگ","آمادهٔ همکاری دورکاری","کارشناسی مهندسی نرم‌افزار"]},
  en:{more:"Details & gallery →", live:"Live", site:"Visit website", source:"Source code on GitHub", pics:"photos", close:"Close", photo:"Photo",
      menuOpen:"Open menu", menuClose:"Close menu", menuLabel:"Main menu", theme:"Toggle light and dark theme", social:"Social profiles",
      langLabel:" — تغییر زبان به فارسی", langText:"فا", shown:n => `${n} projects shown`,
      title:"Sadaf Kohan Ghadosh | Full Stack Developer — ASP.NET Core & React",
      desc:"Portfolio of Sadaf Kohan Ghadosh, Full Stack Developer (ASP.NET Core, React, Angular, Next.js, Python/Django) with 4+ years of experience and 50+ projects. Open to remote and freelance work.",
      marquee:["4+ years full-stack","50+ web, game & bot projects","Healthcare & e-commerce systems","Real-time SignalR & WebRTC","Open to remote work","B.Sc. Software Engineering"]}
};
const FILTERS = [
  {f:"all", fa:"همه", en:"All"}, {f:"web", fa:"وب‌سایت و سامانه", en:"Web & Systems"}, {f:"rt", fa:"بلادرنگ و بازی", en:"Real-time & Games"},
  {f:"ai", fa:"هوش مصنوعی و ربات", en:"AI & Bots"}, {f:"other", fa:"دسکتاپ و محتوا", en:"Desktop & Content"}, {f:"work", fa:"سوابق شرکتی", en:"Company work"}
];

const toFa = n => String(n).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
const numIn = (n, lang) => lang === "fa" ? toFa(n) : String(n);
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Pure render helpers (also used by tools/prerender.mjs to write static, indexable HTML)
function filterButtonsHTML(lang, active){
  return FILTERS.map(x => {
    const n = x.f === "all" ? projects.length : projects.filter(p => p.cat === x.f).length;
    return `<button type="button" data-f="${x.f}" aria-pressed="${x.f === active}">${x[lang]} <span class="n">${numIn(n, lang)}</span></button>`;
  }).join("");
}
function cardHTML(p, i, lang, active){
  const L = p[lang], U = UI[lang];
  const hide = active && active !== "all" && p.cat !== active ? " hide" : "";
  const media = p.imgs[0]
    ? `<img src="assets/works/thumb/${p.imgs[0]}.webp" alt="${esc(L.t)}" width="560" height="420" loading="lazy" decoding="async">`
    : `<span class="ph" aria-hidden="true">${p.icon}</span>`;
  const links = [
    p.link ? `<a class="site" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">${U.site}</a>` : "",
    p.src ? `<a class="src" href="${esc(p.src)}" target="_blank" rel="noopener noreferrer" lang="en">GitHub</a>` : ""
  ].join("");
  return `<article class="work${hide}" data-cat="${p.cat}">
  <div class="thumb${p.imgs[0] ? "" : " noimg"}">${media}<span class="cat">${L.c}</span>${p.live ? `<span class="live">● ${U.live}</span>` : ""}${p.imgs.length > 1 ? `<span class="cnt">${numIn(p.imgs.length, lang)} ${U.pics}</span>` : ""}</div>
  <div class="work-body">
    <h3>${L.t}</h3>
    <p>${L.s}</p>
    <ul class="chips" lang="en">${p.tags.map(t => `<li>${t}</li>`).join("")}</ul>
    <div class="work-actions"><button type="button" class="more" data-i="${i}" aria-haspopup="dialog">${U.more}<span class="sr-only">: ${L.t}</span></button>${links ? `<span class="links">${links}</span>` : ""}</div>
  </div>
</article>`;
}

if (typeof document !== "undefined") (function(){
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const root = document.documentElement;
  const normalize = l => (l === "en" || l === "fa") ? l : null;
  let lang = "fa", filter = "all", rendered = false;
  try { lang = normalize(new URLSearchParams(location.search).get("lang")) || normalize(localStorage.getItem("lang")) || "fa"; } catch(e) {}

  // remember the Persian originals written in index.html
  $$("[data-i18n]").forEach(el => el.dataset.fa = el.innerHTML);
  $$("[data-i18n-alt]").forEach(el => el.dataset.faAlt = el.alt);
  $$("[data-i18n-label]").forEach(el => el.dataset.faLabel = el.getAttribute("aria-label"));

  const setMeta = (sel, attr, val) => { const m = $(sel); if (m) m.setAttribute(attr, val); };

  function renderWorks(){
    $("#filters").innerHTML = filterButtonsHTML(lang, filter);
    $("#works").innerHTML = projects.map((p, i) => cardHTML(p, i, lang, filter)).join("");
    updateStatus();
  }
  function updateStatus(){
    const n = filter === "all" ? projects.length : projects.filter(p => p.cat === filter).length;
    $("#works-status").textContent = UI[lang].shown(numIn(n, lang));
    $("#works-empty").hidden = n > 0;
  }

  function applyLang(){
    const U = UI[lang], isEn = lang === "en";
    root.lang = lang; root.dir = isEn ? "ltr" : "rtl";
    $$("[data-i18n]").forEach(el => { el.innerHTML = isEn ? (EN[el.dataset.i18n] ?? el.dataset.fa) : el.dataset.fa; });
    $$("[data-i18n-alt]").forEach(el => { el.alt = isEn ? (EN[el.dataset.i18nAlt] ?? el.dataset.faAlt) : el.dataset.faAlt; });
    $$("[data-i18n-label]").forEach(el => el.setAttribute("aria-label", isEn ? (EN[el.dataset.i18nLabel] ?? el.dataset.faLabel) : el.dataset.faLabel));
    const lb = $("#langBtn");
    lb.innerHTML = `${U.langText}<span class="sr-only">${U.langLabel}</span>`;
    lb.lang = isEn ? "fa" : "en"; lb.hreflang = isEn ? "fa" : "en"; lb.href = isEn ? "./" : "?lang=en";
    $("#themeBtn").setAttribute("aria-label", U.theme);
    $("#menu").setAttribute("aria-label", U.menuLabel);
    $(".socials").setAttribute("aria-label", U.social);
    $("#close").setAttribute("aria-label", U.close);
    setBurger(menu.classList.contains("open"));
    document.title = U.title;
    setMeta('meta[name="description"]', "content", U.desc);
    setMeta('link[rel="canonical"]', "href", isEn ? "https://sadafkohan.ir/?lang=en" : "https://sadafkohan.ir/");
    setMeta('meta[property="og:url"]', "content", isEn ? "https://sadafkohan.ir/?lang=en" : "https://sadafkohan.ir/");
    setMeta('meta[property="og:locale"]', "content", isEn ? "en_US" : "fa_IR");
    $("#yr").textContent = numIn(new Date().getFullYear(), lang);
    $("#track").innerHTML = [...U.marquee, ...U.marquee].map(x => `<span>${x}</span>`).join("");
    // Persian cards are prerendered into index.html; only re-render when needed
    if (rendered || isEn) renderWorks(); else updateStatus();
    rendered = true;
  }

  // language switch: keeps the URL shareable (?lang=en) and remembers the choice
  $("#langBtn").addEventListener("click", e => {
    e.preventDefault();
    lang = lang === "fa" ? "en" : "fa";
    try { localStorage.setItem("lang", lang); } catch(err) {}
    try { const u = new URL(location.href); lang === "en" ? u.searchParams.set("lang", "en") : u.searchParams.delete("lang"); history.replaceState(null, "", u); } catch(err) {}
    applyLang();
  });

  // theme
  $("#themeBtn").addEventListener("click", () => {
    const t = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = t; try { localStorage.setItem("theme", t); } catch(e) {}
    setMeta('meta[name="theme-color"]', "content", t === "dark" ? "#0d0e12" : "#f7f4ee");
  });

  // mobile menu
  const menu = $("#menu"), burger = $("#burger");
  function setBurger(open){
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? UI[lang].menuClose : UI[lang].menuOpen);
  }
  function toggleMenu(open){ menu.classList.toggle("open", open); setBurger(open); document.body.style.overflow = open ? "hidden" : ""; }
  burger.addEventListener("click", () => toggleMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", e => { if (e.target.closest("a")) toggleMenu(false); });
  matchMedia("(min-width:1101px)").addEventListener?.("change", e => { if (e.matches) toggleMenu(false); });

  // filters (event delegation — buttons are re-rendered on language change)
  $("#filters").addEventListener("click", e => {
    const b = e.target.closest("button[data-f]"); if (!b) return;
    filter = b.dataset.f;
    $$("#filters button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    $$(".work").forEach(w => w.classList.toggle("hide", filter !== "all" && w.dataset.cat !== filter));
    updateStatus();
  });

  // project modal
  const modal = $("#modal"), body = $("#modal-body");
  let lastFocus = null;
  $("#works").addEventListener("click", e => { const b = e.target.closest("button.more"); if (b) openModal(+b.dataset.i); });
  function openModal(i){
    const p = projects[i], L = p[lang], U = UI[lang];
    const gal = p.imgs.length ? `
      <div class="gal-main"><img id="galImg" src="assets/works/${p.imgs[0]}.webp" alt="${esc(L.t)}" decoding="async"></div>
      ${p.imgs.length > 1 ? `<div class="gal-thumbs">${p.imgs.map((m, k) => `<button type="button" data-src="assets/works/${m}.webp" aria-label="${U.photo} ${numIn(k + 1, lang)}" aria-current="${k === 0}"><img src="assets/works/thumb/${m}.webp" alt="" loading="lazy"></button>`).join("")}</div>` : ""}` : `<div class="modal-noimg"></div>`;
    const links = [
      p.link ? `<a class="btn" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">${U.site}</a>` : "",
      p.src ? `<a class="btn ghost" href="${esc(p.src)}" target="_blank" rel="noopener noreferrer">${U.source}</a>` : ""
    ].join("");
    body.innerHTML = `${gal}
      <p class="kicker">${L.c}</p>
      <h2 id="modal-title">${L.t}</h2>
      <p class="md">${L.d}</p>
      <ul class="pts">${L.p.map(x => `<li>${x}</li>`).join("")}</ul>
      <ul class="chips" lang="en">${p.tags.map(t => `<li>${t}</li>`).join("")}</ul>
      ${links ? `<div class="modal-links">${links}</div>` : ""}`;
    body.querySelectorAll(".gal-thumbs button").forEach(t => t.addEventListener("click", () => {
      $("#galImg").src = t.dataset.src;
      body.querySelectorAll(".gal-thumbs button").forEach(x => x.setAttribute("aria-current", String(x === t)));
    }));
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-box").scrollTop = 0;
    $("#close").focus();
  }
  function closeModal(){
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  $("#close").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { if (!modal.hidden) closeModal(); else if (menu.classList.contains("open")) { toggleMenu(false); burger.focus(); } }
    if (e.key === "Tab" && !modal.hidden) { // keep focus inside the dialog
      const f = [...modal.querySelectorAll("a[href],button:not([disabled])")].filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // nav background + active section (IntersectionObserver instead of layout reads on scroll)
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const links = $$("#menu a");
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(a => { const s = $(a.getAttribute("href")); if (s) spy.observe(s); });

    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: .1, rootMargin: "0px 0px -5% 0px" });
    $$(".reveal").forEach(el => io.observe(el));
  } else {
    $$(".reveal").forEach(el => el.classList.add("in"));
  }

  applyLang();
})();
