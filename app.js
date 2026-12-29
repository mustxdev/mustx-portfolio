/* ==========================================================================
   MUSTX — Interactive Controller
   Curved Sidebar • Flowing View-Transition Theme • 3-Language i18n • Store Modal
   ========================================================================== */

const i18n = {
  en: {
    dir: 'ltr',
    roleShort: 'DevSecOps & Studio',
    navHome: 'Overview',
    navProducts: 'Products',
    navExpertise: 'Expertise',
    navStack: 'Stack',
    navContact: 'Contact',
    promoTitle: 'Need a custom build?',
    promoSub: 'Websites, private systems, and automated tools built to order.',
    promoBtn: 'Start a project',
    heroStatus: 'Available for select projects',
    heroTitle1: 'Engineering secure systems & ',
    heroTitleAccent: 'modern digital products',
    heroSubtitle: 'I am Mustx — a Full-Stack DevSecOps engineer and designer crafting fast websites, automated trading tools, and resilient software built with precision.',
    heroPrimaryCta: 'Explore Products',
    heroSecondaryCta: 'Get in Touch',
    proof1Val: 'Full-Stack',
    proof1Lbl: 'Websites, APIs & private systems',
    proof2Val: 'DevSecOps',
    proof2Lbl: 'Hardened cloud & network security',
    proof3Val: 'Direct',
    proof3Lbl: 'Fast delivery & ongoing support',

    productsTitle: 'Products & Services',
    productsLead: 'Ready-to-use digital products, automated trading systems, and custom engineering services.',
    filterAll: 'All',
    filterBots: 'Bots & Systems',
    filterStudio: 'Custom Builds',
    filterSubs: 'Subscriptions',

    p1Cat: 'Algorithmic Trading',
    p1Title: 'Gold Trading Bot (XAUUSD)',
    p1Desc: 'Automated precision trading system engineered specifically for Gold (XAUUSD) with disciplined risk management, fast execution, and clean monitoring.',
    p1Meta: 'Automated • Risk-Managed',

    p2Cat: 'Web Studio',
    p2Title: 'Custom Website Design & Development',
    p2Desc: 'Bespoke, mobile-first websites designed and coded from scratch — fast loading, clean UI/UX, multi-language support, and ready to convert visitors into clients.',
    p2Meta: 'Design + Code • End-to-End',

    p3Cat: 'Software Engineering',
    p3Title: 'Custom Systems & Full-Stack Solutions',
    p3Desc: 'Private business systems, dashboards, accounting workflows, APIs, and secure infrastructure tailored to your exact operational needs.',
    p3Meta: 'Scalable • Hardened Security',

    p4Cat: 'Digital Access',
    p4Title: 'Spotify Lifetime Premium',
    p4Desc: 'Uninterrupted ad-free music access with instant activation, reliable delivery, and direct support whenever you need it.',
    p4Meta: 'Instant Setup • Direct Support',

    p5Cat: 'AI & Developer Access',
    p5Title: 'Gemini & Antigravity Pro Subscription',
    p5Desc: 'Full access to Gemini and Antigravity Pro workflows for builders, creators, and teams looking to move faster with top-tier AI tooling.',
    p5Meta: 'Verified Access • Fast Activation',

    orderBtn: 'Inquire / Order',

    expertiseTitle: 'What I Do',
    expertiseLead: 'Four core disciplines combining visual precision, security engineering, and real business logic.',
    stackTitle: 'Technical Stack',
    stackLead: 'Battle-tested languages, containers, and security infrastructure.',
    stackCol1: 'Languages & Frameworks',
    stackCol2: 'DevSecOps, Cloud & Security',

    contactTitle: 'Let’s Work Together',
    contactLead: 'Reach out directly for custom websites, software systems, or any product listed above.',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    openLabel: 'Open',

    modalSub: 'Choose how you would like to reach out regarding:',
    modalEmail: 'Send Email',
    modalInstagram: 'Message on Instagram',
    modalDiscord: 'Copy Discord (@mu6t)',

    footerCopy: 'Mustx. All rights reserved.',
  },
  ar: {
    dir: 'rtl',
    roleShort: 'هندسة وتصميم',
    navHome: 'الرئيسية',
    navProducts: 'المنتجات',
    navExpertise: 'الخبرات',
    navStack: 'التقنيات',
    navContact: 'تواصل',
    promoTitle: 'تحتاج مشروعاً خاصاً؟',
    promoSub: 'مواقع احترافية، أنظمة خاصة، وأدوات مؤتمتة حسب الطلب.',
    promoBtn: 'ابدأ مشروعك',
    heroStatus: 'متاح لمشاريع مختارة',
    heroTitle1: 'بناء أنظمة مؤمنة و',
    heroTitleAccent: 'منتجات رقمية حديثة',
    heroSubtitle: 'أنا Mustx — مهندس Full-Stack DevSecOps ومصمم واجهات، أبني مواقع سريعة، بوتات تداول مؤتمتة، وأنظمة برمجية دقيقة ومستقرة.',
    heroPrimaryCta: 'استكشف المنتجات',
    heroSecondaryCta: 'تواصل معي',
    proof1Val: 'Full-Stack',
    proof1Lbl: 'مواقع، واجهات برمجية وأنظمة خاصة',
    proof2Val: 'DevSecOps',
    proof2Lbl: 'تأمين السيرفرات والشبكات السحابية',
    proof3Val: 'مباشر',
    proof3Lbl: 'تسليم سريع ودعم فني مستمر',

    productsTitle: 'المنتجات والخدمات',
    productsLead: 'منتجات رقمية جاهزة، أنظمة تداول مؤتمتة، وخدمات تصميم وبرمجة حسب الطلب.',
    filterAll: 'الكل',
    filterBots: 'بوتات وأنظمة',
    filterStudio: 'تصميم وبرمجة',
    filterSubs: 'اشتراكات',

    p1Cat: 'تداول خوارزمي',
    p1Title: 'بوت تداول الذهب (XAUUSD)',
    p1Desc: 'نظام تداول آلي مصمم بدقة للذهب (XAUUSD) مع إدارة مخاطر منضبطة، تنفيذ سريع، ومتابعة واضحة للأداء.',
    p1Meta: 'آلي بالكامل • إدارة مخاطر',

    p2Cat: 'استوديو الويب',
    p2Title: 'تصميم وبرمجة مواقع احترافية',
    p2Desc: 'مواقع مخصصة مصممة ومبرمجة من الصفر — سريعة، متجاوبة مع الهاتف، متعددة اللغات، ومصممة لتحويل الزوار إلى عملاء.',
    p2Meta: 'تصميم + برمجة • متكامل',

    p3Cat: 'هندسة البرمجيات',
    p3Title: 'تطوير أنظمة برمجية متكاملة',
    p3Desc: 'أنظمة شركات خاصة، لوحات تحكم، حلول محاسبية ومالية، وواجهات API مؤمنة بالكامل وفق احتياج عملك.',
    p3Meta: 'قابل للتوسع • حماية عالية',

    p4Cat: 'وصول رقمي',
    p4Title: 'اشتراك Spotify مدى الحياة',
    p4Desc: 'استمتاع مستمر بدون إعلانات مع تفعيل سريع وتسليم موثوق ودعم مباشر متى احتجت.',
    p4Meta: 'تفعيل فوري • دعم مباشر',

    p5Cat: 'أدوات الذكاء الاصطناعي',
    p5Title: 'اشتراك Gemini و Antigravity Pro',
    p5Desc: 'وصول كامل لأدوات Gemini و Antigravity Pro للمطورين وصنّاع المحتوى لإنجاز العمل بسرعة واحترافية أعلى.',
    p5Meta: 'وصول موثوق • تفعيل سريع',

    orderBtn: 'طلب / استفسار',

    expertiseTitle: 'مجالات عملي',
    expertiseLead: 'أربع ركائز تجمع بين التصميم الدقيق، هندسة الأمان، والمنطق المالي والتجاري.',
    stackTitle: 'التقنيات والأدوات',
    stackLead: 'لغات برمجة وبنية تحتية مجرّبة في بيئات العمل الحقيقية.',
    stackCol1: 'لغات البرمجة وأطر العمل',
    stackCol2: 'DevSecOps والسحابة والأمان',

    contactTitle: 'لنعمل معاً',
    contactLead: 'تواصل معي مباشرة لطلب موقع، نظام برمجي، أو أي منتج من القائمة أعلاه.',
    copyLabel: 'نسخ',
    copiedLabel: 'تم النسخ',
    openLabel: 'فتح',

    modalSub: 'اختر طريقة التواصل المناسبة بخصوص:',
    modalEmail: 'إرسال بريد إلكتروني',
    modalInstagram: 'مراسلة عبر إنستغرام',
    modalDiscord: 'نسخ ديسكورد (@mu6t)',

    footerCopy: 'Mustx. جميع الحقوق محفوظة.',
  },
  ku: {
    dir: 'rtl',
    roleShort: 'ئەندازیاری و ستۆدیۆ',
    navHome: 'سەرەکی',
    navProducts: 'بەرهەمەکان',
    navExpertise: 'شارەزایی',
    navStack: 'تەکنەلۆژیا',
    navContact: 'پەیوەندی',
    promoTitle: 'پڕۆژەی تایبەتت دەوێت؟',
    promoSub: 'وێبسایت، سیستەمی تایبەت و ئامرازی ئۆتۆماتیکی بە پێی داواکاری.',
    promoBtn: 'دەستپێکردنی پڕۆژە',
    heroStatus: 'ئامادەم بۆ پڕۆژەی هەڵبژێردراو',
    heroTitle1: 'دروستکردنی سیستەمی پارێزراو و ',
    heroTitleAccent: 'بەرهەمی دیجیتاڵی مۆدێرن',
    heroSubtitle: 'من Mustxـم — ئەندازیاری Full-Stack DevSecOps و دیزاینەر، وێبسایتی خێرا، بۆتی تڕەیدینگ و سیستەمی نەرمەکاڵای ورد و سەقامگیر دروست دەکەم.',
    heroPrimaryCta: 'بەرهەمەکان ببینە',
    heroSecondaryCta: 'پەیوەندیم پێوە بکە',
    proof1Val: 'Full-Stack',
    proof1Lbl: 'وێبسایت، API و سیستەمی تایبەت',
    proof2Val: 'DevSecOps',
    proof2Lbl: 'سێرڤەری پارێزراو و نێتۆرکینگ',
    proof3Val: 'ڕاستەوخۆ',
    proof3Lbl: 'جێبەجێکردنی خێرا و پشتگیری بەردەوام',

    productsTitle: 'بەرهەم و خزمەتگوزارییەکان',
    productsLead: 'بەرهەمی دیجیتاڵی ئامادە، سیستەمی تڕەیدینگی ئۆتۆماتیکی، و خزمەتگوزاری دیزاین و پڕۆگرامسازی.',
    filterAll: 'هەمووی',
    filterBots: 'بۆت و سیستەم',
    filterStudio: 'دیزاین و دروستکردن',
    filterSubs: 'سەبسکرایپشن',

    p1Cat: 'تڕەیدینگی ئۆتۆماتیکی',
    p1Title: 'بۆتی تڕەیدینگی زێڕ (XAUUSD)',
    p1Desc: 'سیستەمی تڕەیدینگی ئۆتۆماتیکی تایبەت بە زێڕ (XAUUSD) بە بەڕێوەبردنی ڕیسکی ورد، جێبەجێکردنی خێرا و چاودێری ڕوون.',
    p1Meta: 'ئۆتۆماتیکی • بەڕێوەبردنی ڕیسک',

    p2Cat: 'ستۆدیۆی وێب',
    p2Title: 'دیزاین و دروستکردنی وێبسایت',
    p2Desc: 'وێبسایتی تایبەت و مۆدێرن لە سفرەوە — خێرا، گونجاو بۆ مۆبایل، فرەزمان، و دیزاینکراو بۆ ڕاکێشانی سەرنجی کڕیاران.',
    p2Meta: 'دیزاین + کۆد • تەواوەتی',

    p3Cat: 'ئەندازیاری سیستەم',
    p3Title: 'دروستکردنی سیستەم و نەرمەکاڵای تایبەت',
    p3Desc: 'سیستەمی تایبەتی بزنس، داشبۆرد، سیستەمی ژمێریاری، API و سێرڤەری پارێزراو بەپێی پێداویستی کارەکەت.',
    p3Meta: 'سەقامگیر • ئاسایشی بەرز',

    p4Cat: 'خزمەتگوزاری دیجیتاڵی',
    p4Title: 'Spotify Lifetime Premium',
    p4Desc: 'گوێگرتنی بێ ڕیکلام بە بەردەوامی، بە چالاککردنی خێرا و پشتگیری ڕاستەوخۆ هەرکاتێک پێویستت بوو.',
    p4Meta: 'چالاککردنی خێرا • پشتگیری ڕاستەوخۆ',

    p5Cat: 'ئامرازەکانی AI',
    p5Title: 'سەبسکرایپشنی Gemini و Antigravity Pro',
    p5Desc: 'دەستگەیشتنی تەواو بە ئامرازەکانی Gemini و Antigravity Pro بۆ پڕۆگرامسازان و داهێنەران بۆ کارکردنی خێراتر.',
    p5Meta: 'دەستگەیشتنی متمانەپێکراو • خێرا',

    orderBtn: 'داواکردن / زانیاری',

    expertiseTitle: 'بوارەکانی شارەزاییم',
    expertiseLead: 'چوار بواری سەرەکی کە دیزاینی ڕاقی، ئاسایشی سایبەری و سیستەمی دارایی پێکەوە دەبەستنەوە.',
    stackTitle: 'تەکنەلۆژیا و ئامرازەکان',
    stackLead: 'زمانەکانی پڕۆگرامسازی و سێرڤەر کە لە پڕۆژە ڕاستەقینەکاندا بەکاریان دەهێنم.',
    stackCol1: 'زمان و فرەیموۆرکەکان',
    stackCol2: 'DevSecOps، کڵاود و ئاسایش',

    contactTitle: 'با پێکەوە کار بکەین',
    contactLead: 'ڕاستەوخۆ پەیوەندیم پێوە بکە بۆ وێبسایت، سیستەمی تایبەت، یان هەر بەرهەمێکی سەرەوە.',
    copyLabel: 'کۆپی',
    copiedLabel: 'کۆپی کرا',
    openLabel: 'کردنەوە',

    modalSub: 'ڕێگای پەیوەندی هەڵبژێرە بۆ:',
    modalEmail: 'ناردنی ئیمەیڵ',
    modalInstagram: 'نامە لە ئینستاگرام',
    modalDiscord: 'کۆپیکردنی دیسکۆرد (@mu6t)',

    footerCopy: 'Mustx. هەموو مافەکان پارێزراون.',
  },
};

const expertiseData = [
  {
    id: 'web',
    en: {
      title: 'Web Design & Full-Stack Engineering',
      desc: 'Designing and shipping high-contrast, mobile-first websites and scalable web applications with clean architecture, fast Core Web Vitals, and polished micro-interactions.',
      points: ['Custom UI/UX Systems', 'Full-Stack APIs & Databases', 'Responsive Mobile-First Builds', 'Speed & SEO Optimization'],
    },
    ar: {
      title: 'تصميم المواقع وتطوير Full-Stack',
      desc: 'تصميم وبرمجة مواقع وتطبيقات ويب سريعة ومتجاوبة مع جميع الشاشات، بهندسة نظيفة وتجربة مستخدم سلسة تحقق أعلى أداء.',
      points: ['تصميم واجهات UI/UX', 'بناء APIs وقواعد البيانات', 'تصميم متجاوب للهاتف', 'تحسين السرعة و SEO'],
    },
    ku: {
      title: 'دیزاینی وێب و گەشەپێدانی Full-Stack',
      desc: 'دیزاین و دروستکردنی وێبسایت و سیستەمی وێبی خێرا و مۆدێرن بە ئەزموونی بەکارهێنەری نایاب و گونجاو بۆ هەموو شاشەکان.',
      points: ['سیستەمی دیزاینی UI/UX', 'دروستکردنی API و داتابەیس', 'گونجاوی تەواو بۆ مۆبایل', 'خێرایی و SEO'],
    },
  },
  {
    id: 'devsecops',
    en: {
      title: 'DevSecOps & Cloud Infrastructure',
      desc: 'Automating containerized deployments, CI/CD pipelines, reverse proxies, and Linux server infrastructure built for 99.9% uptime and zero-downtime releases.',
      points: ['Docker & Kubernetes', 'Automated CI/CD Pipelines', 'Linux Server Administration', 'Nginx & Zero-Trust Access'],
    },
    ar: {
      title: 'DevSecOps والبنية السحابية',
      desc: 'أتمتة النشر عبر الحاويات، خطوط CI/CD، وإدارة خوادم لينكس والبنية السحابية لضمان أعلى استقرار واستمرارية للعمل.',
      points: ['Docker و Kubernetes', 'أتمتة CI/CD', 'إدارة خوادم Linux', 'Nginx والحماية الصفرية'],
    },
    ku: {
      title: 'DevSecOps و ژێرخانی کڵاود',
      desc: 'ئۆتۆماتیککردنی بڵاوکردنەوەی سیستەمەکان بە Docker، CI/CD و بەڕێوەبردنی سێرڤەری Linux بۆ سەقامگیری بەردەوام.',
      points: ['Docker و Kubernetes', 'ئۆتۆماتیککردنی CI/CD', 'بەڕێوەبردنی سێرڤەری Linux', 'Nginx و Zero-Trust'],
    },
  },
  {
    id: 'security',
    en: {
      title: 'Cybersecurity & Networking',
      desc: 'Offensive and defensive security hardening — web vulnerability audits, firewall rules, VLAN segmentation, encrypted VPN tunnels, and secure authentication flows.',
      points: ['Web Security Audits', 'Firewall & Server Hardening', 'TCP/IP & VLAN Routing', 'Encrypted WireGuard VPNs'],
    },
    ar: {
      title: 'الأمن السيبراني والشبكات',
      desc: 'تأمين التطبيقات والخوادم ضد الاختراق، فحص الثغرات، إعداد الجدران النارية وتقسيم الشبكات، وبناء اتصالات VPN مشفرة.',
      points: ['فحص الثغرات الأمنية', 'تحصين الخوادم والجدران', 'توجيه الشبكات و VLAN', 'شبكات VPN المشفرة'],
    },
    ku: {
      title: 'ئاسایشی سایبەری و نێتۆرکینگ',
      desc: 'پشکنین و پاراستنی وێبسایت و سێرڤەرەکان لە هێرش، ڕێکخستنی فایەروۆڵ و VLAN، و دروستکردنی پەیوەندی VPNی پارێزراو.',
      points: ['پشکنینی کەلێنە ئەمنییەکان', 'پاراستنی سێرڤەر و فایەروۆڵ', 'ڕاوتینگی TCP/IP و VLAN', 'تۆڕی VPNی WireGuard'],
    },
  },
  {
    id: 'finance',
    en: {
      title: 'Banking, Accounting & Automation',
      desc: 'Combining financial precision with code — ledger reconciliation, cash-flow systems, digital payment workflows, and algorithmic Gold (XAUUSD) trading automation.',
      points: ['Automated Trading Systems', 'Accounting & Ledger Logic', 'Digital Payment Flows', 'Financial Reporting Tools'],
    },
    ar: {
      title: 'الأنظمة المالية والمحاسبة والأتمتة',
      desc: 'الجمع بين الدقة المحاسبية والبرمجة — أنظمة التدفقات النقدية، المطابقة المالية، حلول الدفع، وأتمتة تداول الذهب.',
      points: ['أنظمة التداول الآلي', 'المنطق المحاسبي والدفاتر', 'عمليات الدفع الرقمي', 'تقارير مالية مؤتمتة'],
    },
    ku: {
      title: 'بانکی، ژمێریاری و ئۆتۆمەیشن',
      desc: 'تێکەڵکردنی وردبینی دارایی لەگەڵ کۆد — سیستەمی ژمێریاری، چاودێری داهات و خەرجی، و ئۆتۆماتیککردنی تڕەیدینگی زێڕ.',
      points: ['سیستەمی تڕەیدینگی ئۆتۆماتیکی', 'لۆژیکی ژمێریاری', 'سیستەمی پارەدانی دیجیتاڵی', 'ڕاپۆرتی دارایی'],
    },
  },
];

let currentLang = localStorage.getItem('mustx_lang') || 'en';
let activeExpertise = 0;
let activeProductTitle = '';

// --------------------------------------------------------------------------
// 1. CURVED SIDEBAR EXPAND / COLLAPSE & MOBILE DRAWER
// --------------------------------------------------------------------------
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileCloseBtn = document.getElementById('mobileCloseBtn');
const mobileBackdrop = document.getElementById('mobileBackdrop');

function toggleDesktopSidebar() {
  const isExpanded = sidebar.classList.toggle('expanded');
  document.body.classList.toggle('sidebar-is-expanded', isExpanded);
  sidebarToggle.setAttribute('aria-expanded', String(isExpanded));
  localStorage.setItem('mustx_sidebar', isExpanded ? 'expanded' : 'collapsed');
}

function openMobileDrawer() {
  sidebar.classList.add('mobile-open');
  mobileBackdrop.classList.add('open');
  mobileMenuBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMobileDrawer() {
  sidebar.classList.remove('mobile-open');
  mobileBackdrop.classList.remove('open');
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

sidebarToggle?.addEventListener('click', toggleDesktopSidebar);
mobileCloseBtn?.addEventListener('click', closeMobileDrawer);
mobileMenuBtn?.addEventListener('click', () => {
  if (sidebar.classList.contains('mobile-open')) {
    closeMobileDrawer();
  } else {
    openMobileDrawer();
  }
});
mobileBackdrop?.addEventListener('click', closeMobileDrawer);

document.querySelectorAll('.side-item, .sidebar-promo-btn').forEach((link) => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) closeMobileDrawer();
  });
});

// Restore desktop sidebar state
if (window.innerWidth > 768 && localStorage.getItem('mustx_sidebar') === 'expanded') {
  sidebar.classList.add('expanded');
  document.body.classList.add('sidebar-is-expanded');
  sidebarToggle?.setAttribute('aria-expanded', 'true');
}

// --------------------------------------------------------------------------
// 2. FLOWING CIRCULAR THEME TOGGLE (View Transitions API + localStorage)
// --------------------------------------------------------------------------
function applyTheme(isLight) {
  document.documentElement.classList.toggle('light', isLight);
  localStorage.setItem('mustx_theme', isLight ? 'light' : 'dark');
  document.querySelectorAll('.theme-switch').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(isLight));
  });
}

function handleThemeSwitch(event) {
  const nextIsLight = !document.documentElement.classList.contains('light');
  const btn = event.currentTarget;

  // Respect prefers-reduced-motion or browsers without View Transitions
  if (
    !document.startViewTransition ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    applyTheme(nextIsLight);
    return;
  }

  const rect = btn.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const transition = document.startViewTransition(() => {
    applyTheme(nextIsLight);
  });

  transition.ready.then(() => {
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${maxRadius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 520,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        pseudoElement: '::view-transition-new(root)',
      }
    );
  });
}

document.querySelectorAll('.theme-switch').forEach((btn) => {
  btn.addEventListener('click', handleThemeSwitch);
});

// Restore saved theme on boot
if (localStorage.getItem('mustx_theme') === 'light') {
  applyTheme(true);
}

// --------------------------------------------------------------------------
// 3. 3-LANGUAGE TRANSLATION ENGINE (EN / AR / KU)
// --------------------------------------------------------------------------
function setLanguage(lang) {
  if (!i18n[lang]) lang = 'en';
  currentLang = lang;
  localStorage.setItem('mustx_lang', lang);

  const dict = i18n[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = dict.dir;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  renderExpertise();
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

// --------------------------------------------------------------------------
// 4. PRODUCTS CATEGORY FILTER + INQUIRY MODAL
// --------------------------------------------------------------------------
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));

    document.querySelectorAll('.product-card').forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden-card', !match);
    });
  });
});

const modalOverlay = document.getElementById('inquiryModal');
const modalProductName = document.getElementById('modalProductName');
const modalEmailLink = document.getElementById('modalEmailLink');

function openInquiryModal(productTitleKey) {
  const dict = i18n[currentLang];
  activeProductTitle = dict[productTitleKey] || productTitleKey;
  modalProductName.textContent = activeProductTitle;
  const subject = encodeURIComponent(`Inquiry: ${activeProductTitle}`);
  const body = encodeURIComponent(`Hi Mustx,\n\nI'm interested in "${activeProductTitle}". Could you share more details?\n`);
  modalEmailLink.href = `mailto:mustxdev@gmail.com?subject=${subject}&body=${body}`;
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeInquiryModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.product-cta').forEach((btn) => {
  btn.addEventListener('click', () => openInquiryModal(btn.dataset.productKey));
});

document.getElementById('modalCloseBtn')?.addEventListener('click', closeInquiryModal);
modalOverlay?.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeInquiryModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeInquiryModal();
    closeMobileDrawer();
  }
});

// --------------------------------------------------------------------------
// 5. INTERACTIVE EXPERTISE PANEL
// --------------------------------------------------------------------------
function renderExpertise() {
  const listEl = document.getElementById('expertiseList');
  if (!listEl) return;

  listEl.innerHTML = expertiseData
    .map((item, idx) => {
      const loc = item[currentLang];
      const active = idx === activeExpertise ? 'active' : '';
      return `
        <button type="button" class="exp-tab ${active}" data-exp-idx="${idx}">
          <span>${loc.title}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      `;
    })
    .join('');

  listEl.querySelectorAll('.exp-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeExpertise = Number(tab.dataset.expIdx);
      renderExpertise();
    });
  });

  const current = expertiseData[activeExpertise][currentLang];
  document.getElementById('expDetailTitle').textContent = current.title;
  document.getElementById('expDetailDesc').textContent = current.desc;
  document.getElementById('expPoints').innerHTML = current.points
    .map((pt) => `<li>${pt}</li>`)
    .join('');
}

// --------------------------------------------------------------------------
// 6. COPY TO CLIPBOARD WITH LIVE CHECKMARK FEEDBACK
// --------------------------------------------------------------------------
async function copyToClipboard(text, buttonEl) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const input = document.createElement('input');
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
  }

  const dict = i18n[currentLang];
  const labelSpan = buttonEl.querySelector('span');
  const prevText = labelSpan ? labelSpan.textContent : buttonEl.textContent;
  buttonEl.classList.add('copied');
  if (labelSpan) labelSpan.textContent = `✓ ${dict.copiedLabel}`;
  else buttonEl.textContent = `✓ ${dict.copiedLabel}`;

  setTimeout(() => {
    buttonEl.classList.remove('copied');
    if (labelSpan) labelSpan.textContent = prevText;
    else buttonEl.textContent = prevText;
  }, 1800);
}

document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', () => copyToClipboard(btn.dataset.copy, btn));
});

// --------------------------------------------------------------------------
// 7. SCROLLSPY & SMOOTH REVEAL OBSERVER
// --------------------------------------------------------------------------
const sections = document.querySelectorAll('section[id]');
const sideItems = document.querySelectorAll('.side-item[data-section]');

const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        sideItems.forEach((item) => {
          item.classList.toggle('active', item.dataset.section === id);
        });
      }
    });
  },
  { rootMargin: '-35% 0px -55% 0px' }
);
sections.forEach((sec) => spyObserver.observe(sec));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Dynamic Copyright Year
const yearEl = document.getElementById('copyrightYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Smooth in-page navigation without adding #hash to URL (so refresh always starts at top)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href').slice(1);
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;
    e.preventDefault();
    if (window.innerWidth <= 768) closeMobileDrawer();
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname);
    }
  });
});

// Always reset scroll to very top on fresh page load / reload
window.addEventListener('pageshow', () => {
  if (!window.location.hash) {
    window.scrollTo(0, 0);
  }
});

// Initialize Language
setLanguage(currentLang);
