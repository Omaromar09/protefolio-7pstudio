// ==========================================================================
// 7P STUDIO — CENTRALIZED PROJECT DATA (SINGLE SOURCE OF TRUTH)
// Live client projects & web applications built and engineered by 7P Studio
// ==========================================================================

export const PROJECTS_DATA = [
  {
    id: 'wazakkir',
    isApp: true,
    title: {
      ar: 'تطبيق وَذَكِّرْ',
      en: 'Wazakkir Islamic App'
    },
    client: 'Wazakkir App',
    category: {
      ar: 'تطبيق أندرويد إسلامي مجاني',
      en: 'Free Islamic Android App'
    },
    short: {
      ar: `تطبيق وَذَكِّرْ: قرآن، أذكار، مواقيت الصلاة، وقبلة، في مكان واحد.
عملناه لوجه الله، مجاني، ومش عايزين منه غير دعوة.. ويكون لينا ولمشاركتك ليه "صدقه جاريه" فقط لا غير
حاجة صغيرة تنفعك في يومك، وتفتكر بيها ربنا.
جرّبه، وابعته لحد تحب الخير يوصله
للتحميل اضغط ع اللينك`,
      en: `Wazakkir App: Quran, Azkar, Prayer Times, and Qibla in one place.
Built purely for the sake of Allah, completely free, asking only for a prayer — and that it becomes an ongoing charity (Sadaqah Jariyah) for us and for your sharing of it.
A small companion to benefit you in your day and remind you of Allah.
Try it, and send it to someone you wish goodness for.
Click the link below to download.`
    },
    tags: {
      ar: ['قرآن كريم كامل', 'أذكار وأدعية يومية', 'مواقيت الصلاة والقبلة', 'مجاني لوجه الله (APK)'],
      en: ['Holy Quran Mushaf', 'Daily Azkar', 'Prayer Times & Qibla', 'Free Android APK']
    },
    url: 'https://www.mediafire.com/file/ztu0vdsbajopyph/Wazakkir.apk/file',
    previewImg: '/projects/wazakkir-home.png',
    appScreenshots: [
      '/projects/wazakkir-home.png',
      '/projects/wazakkir-quran.png'
    ],
    accentColor: '#10B981',
    ctaText: {
      ar: 'اضغط هنا للتحميل',
      en: 'Click Here to Download'
    },
    ctaIcon: 'fa-solid fa-download',
    status: {
      ar: 'تطبيق مجاني متاح للتحميل — صدقة جارية',
      en: 'Free Download Available — Sadaqah Jariyah'
    },
    isLive: true,
    isDemo: false
  },
  {
    id: 'aya',
    title: {
      ar: 'متجر آية للاكسسوارات',
      en: 'Aya Accessories Boutique'
    },
    client: 'Aya Accessories',
    category: {
      ar: 'متجر وسلة مبيعات',
      en: 'E-Commerce Boutique'
    },
    short: {
      ar: 'متجر إكسسوارات هاند ميد، عملناه عشان يسهل على العملاء يختاروا ويطلبوا بالظبط اللي عايزينه عبر الواتساب، من غير تعقيد السلات التقليدية.',
      en: 'A handmade accessories boutique. We built it to make it easy for customers to browse and order exactly what they want via WhatsApp, cutting out the complexity of traditional carts.'
    },
    tags: {
      ar: ['سلة طلب واتساب', 'فلاتر سريعة', 'Mobile-First', 'كتالوج تفاعلي'],
      en: ['WhatsApp Cart', 'Fast Filters', 'Mobile-First', 'Interactive Catalog']
    },
    url: 'https://aya-accessories.vercel.app/',
    previewImg: '/projects/aya-preview.jpg',
    accentColor: '#C8431F',
    status: {
      ar: 'مشروع نشط ويعمل لايف',
      en: 'Live Production Website'
    },
    isLive: true,
    isDemo: false
  },
  {
    id: 'rawnaq',
    title: {
      ar: 'متجر رَوْنَـق للعطور الفاخرة 3D',
      en: 'Rawnaq 3D Luxury Perfumes'
    },
    client: 'Rawnaq Perfumes',
    category: {
      ar: 'تجربة 3D تفاعلية ومتجر عطور',
      en: '3D WebGL Storefront & Fragrance Boutique'
    },
    short: {
      ar: 'متجر وتجربة تفاعلية لبراند عطور فاخرة، فيه زجاجة عطر 3D تفاعلية مع إمكانية التدوير ورشّة عطر، وسلة شراء وطلب مباشر عبر واتساب.',
      en: 'Interactive 3D fragrance boutique with a rotatable WebGL bottle, mist animation, and seamless WhatsApp orders.'
    },
    tags: {
      ar: ['زجاجة عطر 3D تفاعلية', 'سلة طلب واتساب', 'تأثيرات رش ورذاذ تفاعلية', 'واجهة ثلاثية الأبعاد'],
      en: ['Interactive 3D Bottle', 'WhatsApp Checkout', 'Interactive Spray Effects', 'WebGL Experience']
    },
    url: 'https://demo-perfume-sigma.vercel.app/',
    previewImg: '/projects/rawnaq-preview.jpg',
    accentColor: '#FFB800',
    status: {
      ar: 'مشروع نشط ويعمل لايف',
      en: 'Live Production Website'
    },
    isLive: true,
    isDemo: false
  },
  {
    id: 'elara',
    title: {
      ar: 'دار إيلارا للأزياء الراقية (ÉLARA)',
      en: 'ÉLARA Atelier Haute Couture'
    },
    client: 'ÉLARA Atelier',
    category: {
      ar: 'دار أزياء راقية وتجارة إلكترونية فاخرة',
      en: 'Haute Couture & Quiet Luxury Storefront'
    },
    short: {
      ar: 'دار أزياء راقية وتجربة رقمية استثنائية (Maison de couture) بتجسد مفهوم الفخامة الهادئة (Quiet Luxury)، بتشمل مجموعات موسمية للمرأة والرجل، خامات كشمير وحرير طبيعي، أنيميشن سينمائي Three.js، وسلة تسوق فاخرة.',
      en: 'High-fashion digital maison and considered wardrobe experience embodying modern Quiet Luxury. Features seasonal runway collections, natural silk & double-faced cashmere archives, cinematic Three.js intro, and bespoke shopping bag.'
    },
    tags: {
      ar: ['فخامة هادئة Quiet Luxury', 'إنترو سينمائي Three.js', 'دعم ثنائي عربي وإنجليزي', 'سلة وWishlist وبحث ذكي ⌘K'],
      en: ['Quiet Luxury Redefined', 'Cinematic Three.js Intro', 'Bilingual EN & AR Support', 'Bespoke Bag, Wishlist & ⌘K Search']
    },
    url: 'https://elara-omardemo.vercel.app/',
    previewImg: '/projects/elara-preview.jpg',
    accentColor: '#C5A059',
    status: {
      ar: 'مشروع نشط ويعمل لايف',
      en: 'Live Production Website'
    },
    isLive: true,
    isDemo: false
  },
  {
    id: 'flowers',
    title: {
      ar: 'بوتيك جاردان فيفانت للزهور',
      en: 'Jardin Vivant Haute Floriculture'
    },
    client: 'Jardin Vivant Paris',
    category: {
      ar: 'متجر زهور فاخرة 3D وتجربة تفاعلية',
      en: 'Luxury Florals & 3D Storefront'
    },
    short: {
      ar: 'متجر وتجربة رقمية فرنسية فاخرة لبوتيك زهور وتحف نباتية، بيشمل تجربة بتلات وزهور 3D تفاعلية، كتالوج بوكيهات كولومبية نادرة، شحن مبرد، وسلة شراء تفاعلية.',
      en: 'Immersive French haute floristry boutique and digital sanctuary featuring interactive 3D WebGL flora, rare Colombian garden roses catalog, and climate-controlled courier delivery.'
    },
    tags: {
      ar: ['زهور وبتلات 3D تفاعلية', 'سلة وبوكيهات مخصصة', 'شحن مبرد فاخر', 'كتالوج وبحث تفاعلي ⌘K'],
      en: ['Interactive 3D Flora', 'Bespoke Bouquet Builder', 'Chilled Silk-Box Courier', 'Interactive ⌘K Catalog']
    },
    url: 'https://flowers-pi-two.vercel.app/',
    previewImg: '/projects/flowers-preview.jpg',
    accentColor: '#E11D48',
    status: {
      ar: 'مشروع نشط ويعمل لايف',
      en: 'Live Production Website'
    },
    isLive: true,
    isDemo: false
  },
  {
    id: 'festival',
    title: {
      ar: 'حلواني فيستيفال فايف ستار',
      en: 'Festival Pastry 5-Star'
    },
    client: 'Festival Pastry',
    category: {
      ar: 'منيو ومطاعم',
      en: 'Food & Pastry'
    },
    short: {
      ar: 'موقع لحلواني تورت وحلويات في الهرم، بيعرض الأصناف والأسعار وفروع المحل والطلب أونلاين بأسلوب عصري وسريع.',
      en: 'A dedicated website for a premium cake and pastry shop in Haram, Cairo. Showcases menus, prices, and locations, making online ordering straightforward for their customers.'
    },
    tags: {
      ar: ['منيو تورت تفاعلية', 'فروع ومواعيد', 'خفيف وسريع', 'طلب واتساب'],
      en: ['Interactive Menu', 'Branch Locator', 'Ultra Fast', 'WhatsApp Order']
    },
    url: 'https://festival-fivestar.vercel.app/',
    previewImg: '/projects/festival-preview.jpg',
    accentColor: '#F59E0B',
    status: {
      ar: 'مشروع نشط ويعمل لايف',
      en: 'Live Production Website'
    },
    isLive: true,
    isDemo: false
  },
  {
    id: 'kayan',
    title: {
      ar: 'كيان للأزياء العصرية',
      en: 'Kayan Luxury Fashion'
    },
    client: 'Kayan Clothes',
    category: {
      ar: 'براند أزياء وتجارة إلكترونية',
      en: 'Fashion & E-Commerce'
    },
    short: {
      ar: 'منصة رقمية لبراند ملابس عصري، بتعرض الكولكشن بشكل شيك وسلس مع سلايدر تفاعلي، لوك بوك، وسلة مشتريات فورية.',
      en: 'Contemporary apparel storefront featuring editorial lookbooks, fluid transitions, and seamless shopping cart.'
    },
    tags: {
      ar: ['سلايدر كولكشن أنيق', 'لوك بوك أزياء فاخر', 'سلة مشتريات سلسة', 'تصميم مودرن راقي'],
      en: ['Lookbook Slider', 'Shopping Cart', 'Luxury Editorial', 'Fluid Transitions']
    },
    url: 'https://kayan-clothes.vercel.app/',
    previewImg: '/projects/kayan-preview.jpg',
    accentColor: '#E8A33D',
    status: {
      ar: 'مشروع نشط ويعمل لايف',
      en: 'Live Production Website'
    },
    isLive: true,
    isDemo: false
  },
  {
    id: 'elveranda',
    title: {
      ar: 'مساحة عمل الڤراندا',
      en: 'El Veranda Coworking Hub'
    },
    client: 'El Veranda',
    category: {
      ar: 'مساحة عمل وحجوزات',
      en: 'Coworking & Booking'
    },
    short: {
      ar: 'موقع لوورك سبيس ومكان مذاكرة في شبرا، فيه أسعار الساعات والغرف وخدمات المكان وحجز فوري.',
      en: 'Coworking and study hub web presence with hourly rate cards, meeting room reservations, and amenities.'
    },
    tags: {
      ar: ['حساب بالساعة', 'حجز غرف اجتماعات', 'تفاصيل باقات ومشروبات', 'موقع جغرافي دقيق'],
      en: ['Hourly Pricing', 'Room Booking', 'Amenities & Speeds', 'Map & Hours']
    },
    url: 'https://elvaranda.vercel.app/',
    previewImg: '/projects/elveranda.jpg',
    accentColor: '#2EE6FF',
    status: {
      ar: 'مشروع نشط ويعمل لايف',
      en: 'Live Production Website'
    },
    isLive: true,
    isDemo: false
  },
  {
    id: 'xops',
    title: {
      ar: 'لاونج إكس أو بلايستيشن',
      en: 'XO PS Gaming Lounge'
    },
    client: 'XO PS Lounge',

    category: {
      ar: 'لاونج بلايستيشن ونظام حجوزات',
      en: 'Gaming Lounge & Booking System'
    },
    short: {
      ar: 'منصة رقمية متكاملة للاونج ألعاب وبلايستيشن، بتشمل حجز فوري لـ 15 غرفة معزولة، استعراض أجهزة PS5 ومكتبة الألعاب، وقسم ريست متكامل للمشروبات والسناكس.',
      en: 'Full-featured web platform for a premier gaming lounge, featuring online reservations for 15 soundproof VIP suites, PS5 specs, games library, and cafe bar menu.'
    },
    tags: {
      ar: ['حجز 15 غرفة أونلاين', 'أجهزة PS5 ومكتبة ألعاب', 'تصميم Dark Mode عصري', 'قائمة كافيه وسناكس'],
      en: ['15 Rooms Booking', 'PS5 & Games Library', 'Modern Dark Mode', 'Cafe & Lounge Menu']
    },
    url: 'https://demoplaystaion-plum.vercel.app/',
    previewImg: '/projects/xops-preview.jpg',
    accentColor: '#C69255',
    status: {
      ar: 'مشروع نشط ويعمل لايف',
      en: 'Live Production Web App'
    },
    isLive: true,
    isDemo: false
  }
];

export const REAL_STATS = {
  totalProjects: PROJECTS_DATA.length, // 9
  liveClientProjects: PROJECTS_DATA.length, // 9
  industriesCovered: {
    ar: 'تطبيقات إسلامية، أزياء راقية، زهور، عطور 3D، متاجر، مطاعم، مساحات عمل، وجيمينج',
    en: 'Islamic Apps, Haute Couture, Florals, 3D Fragrances, Boutiques, Dining, Hubs & Gaming'
  },
  deliveryWindow: {
    ar: '7 - 14 يوم عمل',
    en: '7 - 14 Business Days'
  },
  whatsappResponse: {
    ar: 'متاح للرد طوال الأسبوع',
    en: 'Active Support 7 Days'
  }
};
