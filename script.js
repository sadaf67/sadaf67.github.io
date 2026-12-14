// =====================================================================
//  تنظیمات — اگر آدرس لینکدین دارید اینجا بنویسید تا آیکونش نمایش داده شود
// =====================================================================
const LINKEDIN_URL = ""; // مثال: "https://www.linkedin.com/in/your-name"

// ===== پروژه‌ها — برای افزودن/ویرایش فقط همین آرایه را تغییر دهید =====
// cat: web | rt (بلادرنگ و بازی) | ai (هوش مصنوعی و ربات) | work (سوابق شرکتی)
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
  { cat:"web", icon:"💊", imgs:["elahenaz-1","elahenaz-2","elahenaz-3","elahenaz-4","elahenaz-5"],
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
  { cat:"web", icon:"🩺", imgs:["clinic-1"],
    tags:["ASP.NET Core 8 API","Next.js","TypeScript","SQL Server","Docker"],
    fa:{c:"سلامت", t:"ClinicSystem — نوبت‌دهی و مدیریت مطب", s:"نوبت‌دهی آنلاین، پروندهٔ الکترونیک بیمار و پنل پزشک و منشی.",
        d:"سامانهٔ مدیریت مطب با معماری تمیز و فرانت‌اند Next.js.",
        p:["نوبت‌دهی آنلاین بیماران","پروندهٔ الکترونیک بیمار","پنل پزشک و پنل منشی"]},
    en:{c:"Healthcare", t:"ClinicSystem — Appointments & Practice Management", s:"Online booking, electronic patient records, doctor and secretary panels.",
        d:"Clinic management system with Clean Architecture and a Next.js front-end.",
        p:["Online patient appointments","Electronic patient records","Doctor and secretary dashboards"]}},
  { cat:"web", icon:"🧪", imgs:["lab-1"],
    tags:["ASP.NET Core 8 MVC","Clean Architecture","SQL Server"],
    fa:{c:"سلامت", t:"آزمایشگاه روژینا", s:"نوبت‌دهی آنلاین و مشاهدهٔ آنلاین جواب آزمایش.",
        d:"وب‌سایت و پنل آزمایشگاه طبی.", p:["معرفی خدمات","نوبت‌دهی آنلاین","مشاهدهٔ جواب آزمایش","پنل مدیریت و اخبار"]},
    en:{c:"Healthcare", t:"Rozhina Medical Lab", s:"Online booking and online test results.",
        d:"Website and admin panel for a medical laboratory.", p:["Service catalogue","Online booking","Online test results","Admin panel and news"]}},
  { cat:"web", icon:"🏠", imgs:["roshan-1"],
    tags:["Node.js","TypeScript","Prisma","PostgreSQL","Next.js 14"],
    fa:{c:"املاک", t:"فرتاک — پلتفرم PropTech املاک", s:"جستجوی ملک روی نقشه، CRM، کیف پول، مزایده و داشبورد تحلیلی.",
        d:"پلتفرم املاک با نقش‌های مشتری، مشاور، آژانس و ادمین.",
        p:["ثبت و جستجوی ملک روی نقشه","CRM مدیریت لیدها","کیف پول و زرین‌پال","مزایده و باشگاه مشتریان","داشبورد تحلیلی (BI)"]},
    en:{c:"Real Estate", t:"Fartak — PropTech Platform", s:"Map search, CRM, wallet, auctions and an analytics dashboard.",
        d:"Real-estate platform with customer, agent, agency and admin roles.",
        p:["Property listing and map search","Lead-management CRM","Wallet and Zarinpal","Auctions and loyalty club","BI dashboard"]}},
  { cat:"web", icon:"💍", imgs:["goldshop-1"],
    tags:["ASP.NET Core 8","SignalR","Hangfire","SQL Server"],
    fa:{c:"فروشگاه", t:"GoldShop — فروشگاه طلا و جواهر", s:"قیمت لحظه‌ای طلا و قفل قیمت هنگام خرید.",
        d:"فروشگاه آنلاین طلا با به‌روزرسانی لحظه‌ای قیمت.", p:["قیمت لحظه‌ای طلا","قفل قیمت هنگام خرید","پیگیری سفارش","پنل مدیریت"]},
    en:{c:"E-commerce", t:"GoldShop — Jewelry Store", s:"Live gold prices with price-lock at checkout.",
        d:"Online jewelry store with real-time price updates.", p:["Live gold price","Price lock at checkout","Order tracking","Admin panel"]}},
  { cat:"web", icon:"🎓", imgs:["school-1"],
    tags:["ASP.NET Core 8","SignalR","Hangfire","SQL Server"],
    fa:{c:"آموزش", t:"سامانهٔ مدیریت آموزشگاه", s:"ثبت‌نام، حضور و غیاب، نمره، تقویم کلاس و پیامک.",
        d:"مدیریت کامل هنرجو، دبیر و درس.", p:["ثبت‌نام و مدیریت هنرجو و دبیر","حضور و غیاب و نمره","تقویم کلاس‌ها و نمودار پیشرفت","ارسال پیامک"]},
    en:{c:"Education", t:"School Management System", s:"Enrollment, attendance, grades, class calendar and SMS.",
        d:"Complete management of students, teachers and courses.", p:["Enrollment, students & teachers","Attendance and grades","Class calendar and progress charts","SMS notifications"]}},
  { cat:"web", icon:"📈", imgs:["market-1"],
    tags:["ASP.NET Core 8","SignalR",".NET 9","Next.js"],
    fa:{c:"مالی", t:"تحلیل بازار و پالس بازار", s:"رصد لحظه‌ای ارز دیجیتال، فارکس، بورس، طلا و دلار.",
        d:"سامانه‌های رصد بازار مالی با بروزرسانی لحظه‌ای و تحلیل هوشمند.", p:["رصد لحظه‌ای بازارهای جهانی و داخلی","داشبورد تحلیلی","معماری ماژولار .NET 9"]},
    en:{c:"Finance", t:"Market Analysis & MarketPulse", s:"Real-time tracking of crypto, forex, stocks, gold and USD.",
        d:"Financial market monitoring with live updates and smart analysis.", p:["Live global and local market tracking","Analytics dashboard","Modular .NET 9 architecture"]}},
  { cat:"web", icon:"🧩", imgs:["mindplay-1"],
    tags:["ASP.NET Core 8","Clean Architecture","SQLite"],
    fa:{c:"سلامت", t:"MindPlay — توان‌بخشی شناختی کودک", s:"بازی‌های شناختی، ارزیابی استاندارد و گزارش برای درمانگر و والدین.",
        d:"پلتفرم بازی‌درمانی برای کودکان.", p:["بازی‌های شناختی","ارزیابی استاندارد","گزارش برای کاردرمانگر، روان‌شناس و والدین"]},
    en:{c:"Healthcare", t:"MindPlay — Cognitive Rehab for Kids", s:"Cognitive games, standard assessments and reports for therapists and parents.",
        d:"Play-therapy platform for children.", p:["Cognitive games","Standardized assessments","Reports for therapists and parents"]}},
  { cat:"rt", icon:"🎲", imgs:["sicbo-1"],
    tags:["ASP.NET Core 9","SignalR","React","LiveKit","WebRTC"],
    fa:{c:"بازی چندنفرهٔ زنده", t:"بازی‌های آنلاین زنده (SicBo، شطرنج، تخته‌نرد، حکم...)", s:"هستهٔ مشترک بلادرنگ با ویدیو و صدای زنده و چت؛ فقط ژتون مجازی.",
        d:"خانوادهٔ بازی‌های چندنفره که روی یک هستهٔ مشترک ساخته شده‌اند: SicBo، پوکر، شطرنج، حکم، تخته‌نرد، منچ، مار و پله و پاسور.",
        p:["همگام‌سازی لحظه‌ای با SignalR","ویدیو و صدای زنده با LiveKit / WebRTC","چت زنده و کیف پول ژتون مجازی (بدون پول واقعی)","پنل ادمین و مدیریت اشتراک"]},
    en:{c:"Live Multiplayer", t:"Live Online Games (SicBo, Chess, Backgammon, Hokm…)", s:"Shared real-time core with live video, voice and chat; virtual tokens only.",
        d:"A family of multiplayer games built on one shared core: SicBo, Poker, Chess, Hokm, Backgammon, Ludo, Snakes & Ladders and Pasur.",
        p:["Real-time sync with SignalR","Live video & voice via LiveKit / WebRTC","Live chat and virtual-token wallet (no real money)","Admin and subscription panel"]}},
  { cat:"rt", icon:"🎥", imgs:["hammeet-1"],
    tags:["ASP.NET Core 8","React","TypeScript","LiveKit"],
    fa:{c:"جلسهٔ آنلاین", t:"هم‌دیدار — جلسه و کلاس آنلاین", s:"جلسه و کلاس تصویری و صوتی دوزبانه با WebRTC.",
        d:"پلتفرم جلسات آنلاین فارسی و انگلیسی.", p:["تماس تصویری و صوتی گروهی","رابط فارسی و انگلیسی","معماری تمیز"]},
    en:{c:"Video Meetings", t:"HamMeet — Online Meetings & Classes", s:"Bilingual video and audio meetings over WebRTC.",
        d:"Online meeting platform in Persian and English.", p:["Group video & audio calls","Persian and English UI","Clean Architecture"]}},
  { cat:"ai", icon:"🤖", imgs:["visitor-1"],
    tags:["ASP.NET Core 8","Next.js","FastAPI","Claude API","Redis","Docker"],
    fa:{c:"هوش مصنوعی", t:"ویزیتور — پلتفرم فریلنسینگ هوشمند", s:"تطبیق پروژه و فریلنسر با هوش مصنوعی و پرداخت امانی.",
        d:"پلتفرم فریلنسینگ با میکروسرویس پایتون و هوش مصنوعی.", p:["تطبیق هوشمند پروژه و فریلنسر","جمع‌آوری خودکار پروژه‌ها","بازاریابی با ربات تلگرام","کیف پول و پرداخت امانی (Escrow)"]},
    en:{c:"AI", t:"Visitor — Smart Freelancing Platform", s:"AI matching of projects and freelancers with escrow payments.",
        d:"Freelancing platform with a Python microservice and AI.", p:["AI project/freelancer matching","Automatic project scraping","Telegram-bot marketing","Wallet and escrow payments"]}},
  { cat:"ai", icon:"💬", imgs:["bots-1"],
    tags:[".NET 9","Twilio","Whisper","Instagram Graph API","Telegram.Bot"],
    fa:{c:"ربات و دستیار", t:"دستیار تلفنی و ربات‌های پیام‌رسان", s:"پاسخ‌گویی خودکار به تماس تلفنی، واتساپ، اینستاگرام و تلگرام با هوش مصنوعی.",
        d:"مجموعه ربات‌ها و دستیارهای هوشمند برای کسب‌وکارها.", p:["دستیار تلفنی با صدای طبیعی فارسی","پاسخ خودکار دایرکت و کامنت اینستاگرام","ربات واتساپ با پنل وب","ربات تلگرام چندمدلی و ربات فروش اشتراک"]},
    en:{c:"Bots & Assistants", t:"AI Phone Assistant & Messaging Bots", s:"AI auto-replies for phone calls, WhatsApp, Instagram and Telegram.",
        d:"A set of smart bots and assistants for businesses.", p:["Phone assistant with natural Persian voice","Instagram DM & comment auto-replies","WhatsApp bot with web panel","Multi-model Telegram bot and subscription-sales bot"]}},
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
  st1:"+ years experience", st2:"+ projects delivered", st3:"+ technologies & tools", st4:"% remote-ready",
  fH:"Core skills", f1h:"Back-End & .NET", f1p:"Services and web apps with C# and ASP.NET Core, Clean Architecture, authentication and real-time communication.",
  f2h:"Front-End", f2p:"Interactive UIs, state management and reusable components.",
  f3h:"Python & AI", f3p:"APIs with Django REST Framework and FastAPI, Telegram/Instagram bots and LLM integrations.",
  f4h:"Data, Architecture & DevOps", f4p:"Database modeling, design patterns, message queues, containers and deployment on Linux and Windows servers.",
  pH:"How we work — 4 phases", p1h:"Requirements", p1p:"Understand the business, define roles and features, estimate time.",
  p2h:"Architecture & Database", p2p:"Design the data model and API and pick the right stack for the scale.",
  p3h:"Build & Test", p3p:"Incremental delivery with interim releases and automated tests.",
  p4h:"Deploy & Support", p4p:"Hosting or server setup, domain and SSL, and post-launch support.",
  avail:"Currently accepting new projects and remote positions",
  wH:"Projects & selected work", fa:"All", fw:"Web & Systems", fr:"Real-time & Games", fai:"AI & Bots", fwk:"Company work",
  cH:"Get in touch", cL:"For remote positions, freelance projects or consulting, reach me through any of these channels.",
  c1s:"WhatsApp", c1b:"Direct message", c1e:"Send message", c2s:"Telegram", c2b:"Quick chat", c2e:"Open Telegram",
  c3b:"Code & projects", c3e:"View GitHub", c4s:"Email", c4b:"Official email", c4e:"Send email",
  loc:"📍 Shiraz, Iran — working remotely with local and international teams", cv:"Download résumé (PDF)"
};
const UI = {
  fa:{more:"جزئیات و گالری", live:"آنلاین", site:"مشاهدهٔ سایت", pics:"عکس",
      title:"صدف کهن قادش | توسعه‌دهندهٔ فول‌استک ASP.NET Core و React",
      marquee:["+۴ سال توسعهٔ فول‌استک","+۵۰ پروژهٔ وب، بازی و ربات","سامانه‌های پزشکی و فروشگاهی","SignalR و WebRTC بلادرنگ","آمادهٔ همکاری دورکاری","کارشناسی مهندسی نرم‌افزار"]},
  en:{more:"Details & gallery", live:"Live", site:"Visit website", pics:"photos",
      title:"Sadaf Kohan Ghadosh | Full Stack Developer — ASP.NET Core & React",
      marquee:["4+ years full-stack","50+ web, game & bot projects","Healthcare & e-commerce systems","Real-time SignalR & WebRTC","Open to remote work","B.Sc. Software Engineering"]}
};

let lang = "fa";
try { lang = localStorage.getItem("lang") || (new URLSearchParams(location.search).get("lang")) || "fa"; } catch(e) {}
const fa = n => String(n).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
const num = n => lang === "fa" ? fa(n) : String(n);
const $ = s => document.querySelector(s);

// keep original Persian text
document.querySelectorAll("[data-i18n]").forEach(el => el.dataset.fa = el.innerHTML);

function renderMarquee(){
  const items = UI[lang].marquee.map(x => `<span>${x}</span>`).join("");
  $("#track").innerHTML = items + items;
}

function renderWorks(){
  const works = $("#works"); works.innerHTML = "";
  const f = document.querySelector("#filters .on").dataset.f;
  projects.forEach((p, i) => {
    const L = p[lang];
    const el = document.createElement("button");
    el.className = "work" + (f !== "all" && p.cat !== f ? " hide" : "");
    el.type = "button";
    const cover = p.imgs[0] ? `<img src="assets/works/${p.imgs[0]}.webp" alt="${L.t}" loading="lazy">` : p.icon;
    el.innerHTML = `
      <div class="thumb">${cover}<span class="cat">${L.c}</span>${p.live ? `<span class="live">● ${UI[lang].live}</span>` : ""}${p.imgs.length > 1 ? `<span class="cnt">${num(p.imgs.length)} ${UI[lang].pics}</span>` : ""}</div>
      <div class="work-body">
        <h4>${L.t}</h4>
        <p>${L.s}</p>
        <div class="chips">${p.tags.map(t => `<i>${t}</i>`).join("")}</div>
        <span class="more">${UI[lang].more}</span>
      </div>`;
    el.onclick = () => openModal(i);
    works.appendChild(el);
  });
}

function applyLang(){
  const h = document.documentElement;
  h.lang = lang; h.dir = lang === "fa" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.innerHTML = lang === "en" ? (EN[el.dataset.i18n] ?? el.dataset.fa) : el.dataset.fa;
  });
  $("#langBtn").textContent = lang === "fa" ? "EN" : "فا";
  document.title = UI[lang].title;
  $("#yr").textContent = lang === "fa" ? new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(new Date()) : new Date().getFullYear();
  document.querySelectorAll("[data-count]").forEach(c => { if (c.dataset.done) c.textContent = num(c.dataset.count); });
  renderMarquee(); renderWorks();
}

// modal + gallery
const modal = $("#modal"), body = $("#modal-body");
let lastFocus = null;
function openModal(i){
  const p = projects[i], L = p[lang];
  const gal = p.imgs.length ? `
    <div class="gal-main"><img id="galImg" src="assets/works/${p.imgs[0]}.webp" alt="${L.t}"></div>
    ${p.imgs.length > 1 ? `<div class="gal-thumbs">${p.imgs.map((m, k) => `<img src="assets/works/${m}.webp" data-k="${k}" class="${k ? "" : "on"}" alt="">`).join("")}</div>` : ""}` : `<div style="height:2.4rem"></div>`;
  body.innerHTML = `${gal}
    <p class="kicker">${L.c}</p>
    <h4>${L.t}</h4>
    <p class="md">${L.d}</p>
    <ul>${L.p.map(x => `<li>${x}</li>`).join("")}</ul>
    <div class="chips">${p.tags.map(t => `<i>${t}</i>`).join("")}</div>
    ${p.link ? `<a class="btn" href="${p.link}" target="_blank" rel="noopener">${UI[lang].site}</a>` : ""}`;
  body.querySelectorAll(".gal-thumbs img").forEach(t => t.onclick = () => {
    $("#galImg").src = t.src;
    body.querySelectorAll(".gal-thumbs img").forEach(x => x.classList.toggle("on", x === t));
  });
  lastFocus = document.activeElement;
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  $("#close").focus();
  modal.querySelector(".modal-box").scrollTop = 0;
}
function closeModal(){
  modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
$("#close").onclick = closeModal;
modal.onclick = e => { if (e.target === modal) closeModal(); };
document.addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });

// filters
document.querySelectorAll("#filters button").forEach(b => b.onclick = () => {
  document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("on", x === b));
  const f = b.dataset.f;
  document.querySelectorAll(".work").forEach((w, i) => w.classList.toggle("hide", f !== "all" && projects[i].cat !== f));
});

// language + theme buttons
$("#langBtn").onclick = () => { lang = lang === "fa" ? "en" : "fa"; try { localStorage.setItem("lang", lang); } catch(e) {} applyLang(); };
$("#themeBtn").onclick = () => {
  const h = document.documentElement, t = h.dataset.theme === "dark" ? "light" : "dark";
  h.dataset.theme = t; try { localStorage.setItem("theme", t); } catch(e) {}
  document.querySelector('meta[name="theme-color"]').content = t === "dark" ? "#0d0e12" : "#f7f4ee";
};

// nav
const nav = $("#nav"), menu = $("#menu");
$("#burger").onclick = () => menu.classList.toggle("open");
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
const links = [...menu.querySelectorAll("a")];
addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", scrollY > 40);
  let cur = "";
  links.forEach(a => { const s = document.querySelector(a.getAttribute("href")); if (s && s.getBoundingClientRect().top < innerHeight / 3) cur = a.getAttribute("href"); });
  links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === cur));
}, { passive: true });

// LinkedIn
if (LINKEDIN_URL) { const l = $("#linkedinLink"); l.href = LINKEDIN_URL; l.hidden = false; }

applyLang();

// reveal + counters
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  const c = e.target.querySelector("[data-count]");
  if (c) {
    const end = +c.dataset.count; let v = 0; const step = Math.max(1, Math.ceil(end / 40));
    const t = setInterval(() => { v = Math.min(end, v + step); c.textContent = num(v); if (v >= end) { clearInterval(t); c.dataset.done = 1; } }, 35);
  }
  io.unobserve(e.target);
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
