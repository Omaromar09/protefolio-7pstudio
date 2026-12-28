// ==========================================================================
// 7P STUDIO 2.0 — CENTRALIZED PROJECT DATA (SINGLE SOURCE OF TRUTH)
// All 9 original projects preserved verbatim in IDs, names, links, and assets.
// Case study notes describe strictly verified UI/functional aspects only.
// Zero fabricated client metrics, revenue figures, or unverified technologies.
// ==========================================================================

export const PROJECTS_DATA = [
  {
    id: 'wazakkir',
    index: '01',
    isApp: true,
    filterGroup: 'app',
    layout: 'wazakkir',
    surface: 'wazakkir',
    title: {
      ar: 'تطبيق وَذَكِّرْ',
      en: 'Wazakkir Islamic App'
    },
    client: 'Wazakkir App',
    category: {
      ar: 'تطبيق أندرويد إسلامي مجاني',
      en: 'Free Islamic Android App'
    },
    badgeType: {
      ar: 'تطبيق مجاني · صدقة جارية',
      en: 'Free App · Sadaqah Jariyah'
    },
    short: {
      ar: `تطبيق وَذَكِّرْ: قرآن، أذكار، مواقيت الصلاة، وقبلة، في مكان واحد.
عملناه لوجه الله، مجاني، ومش عايزين منه غير دعوة.. ويكون لينا ولمشاركتك ليه "صدقة جارية" فقط لا غير.
حاجة صغيرة تنفعك في يومك، وتفتكر بيها ربنا.
جرّبه، وابعته لحد تحب الخير يوصله.`,
      en: `Wazakkir App brings the Holy Quran, daily Azkar, prayer times, and Qibla direction into one calm place.
Built purely for the sake of Allah, completely free, asking only for a prayer — and that sharing it remains an ongoing charity (Sadaqah Jariyah).
A quiet daily companion made to benefit you and remind you of Allah.`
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
      ar: 'تحميل التطبيق (APK)',
      en: 'Download App (APK)'
    },
    ctaIcon: 'fa-solid fa-download',
    status: {
      ar: 'تطبيق مجاني متاح للتحميل — صدقة جارية',
      en: 'Free Download Available — Sadaqah Jariyah'
    },
    isLive: true,
    isDemo: false,
    isNonCommercial: true,
    caseStudy: {
      idea: {
        ar: 'توفير تطبيق يومي هادئ وخالٍ من التعقيد يجمع المصحف الشريف، الأذكار، مواقيت الصلاة، واتجاه القبلة في واجهة عربية واضحة ومريحة للعين.',
        en: 'Creating a calm, distraction-free mobile companion combining the full Quran Mushaf, daily Azkar, prayer times, and Qibla direction in a clear Arabic interface.'
      },
      solution: {
        ar: 'تصميم واجهة عربية بألوان هادئة (الأخضر الداكن والعاجي) تسهل القراءة والوصول السريع للصفحة الحالية في المصحف وآية اليوم والصلاة القادمة مع عداد زمني مباشر.',
        en: 'A serene deep-green and ivory reading interface prioritizing legibility, direct Mushaf page resume, Verse of the Day, and a live countdown to the next prayer.'
      },
      note: {
        ar: 'هذا التطبيق عمل خيري مجاني بالكامل (صدقة جارية) ولا نعرضه ضمن مشاريع الاستوديو التجارية.',
        en: 'This application is released completely free as Sadaqah Jariyah and is kept distinct from commercial client commissions.'
      },
      verifiedStack: {
        ar: 'تطبيق أندرويد (APK) · واجهة عربية RTL',
        en: 'Android APK · Arabic RTL Interface'
      }
    }
  },
  {
    id: 'aya',
    index: '02',
    filterGroup: 'web',
    layout: 'split',
    surface: 'ivory',
    title: {
      ar: 'متجر آية للاكسسوارات',
      en: 'Aya Accessories Boutique'
    },
    client: 'Aya Accessories',
    category: {
      ar: 'متجر إلكتروني وسلة واتساب',
      en: 'E-Commerce Boutique'
    },
    badgeType: {
      ar: 'مشروع عميل حي',
      en: 'Live Client Project'
    },
    short: {
      ar: 'متجر إكسسوارات هاند ميد بنيناه لتسهيل التصفح والاختيار وإرسال الطلب مباشرة عبر واتساب، بدون خطوات سلات التسوق المعقدة.',
      en: 'A handmade accessories boutique designed to help customers browse pieces, filter quickly, and place their exact order through WhatsApp without traditional checkout friction.'
    },
    tags: {
      ar: ['سلة طلب واتساب', 'فلاتر سريعة', 'Mobile-First', 'كتالوج تفاعلي'],
      en: ['WhatsApp Cart', 'Fast Filters', 'Mobile-First', 'Interactive Catalog']
    },
    url: 'https://aya-accessories.vercel.app/',
    previewImg: '/projects/aya-preview.jpg',
    secondaryImg: '/projects/aya.jpg',
    accentColor: '#C8431F',
    status: {
      ar: 'مشروع نشط ويعمل لايف',
      en: 'Live Production Website'
    },
    isLive: true,
    isDemo: false,
    caseStudy: {
      idea: {
        ar: 'تحويل عرض قطع الإكسسوارات اليدوية من منشورات متفرقة إلى متجر منظم يسهل على الزائرة مقارنة القطع والطلب في ثوانٍ.',
        en: 'Moving handmade accessories from scattered social posts into an organized digital storefront where shoppers can filter and order in seconds.'
      },
      solution: {
        ar: 'كتالوج تفاعلي مصمم للموبايل أولاً مع فلاتر واضحة وسلة تجمع تفاصيل الطلب وترسلها برسالة جاهزة إلى واتساب المتجر مباشرة.',
        en: 'A mobile-first catalog with fast category filtering and an instant cart that composes a clean itemized WhatsApp message directly to the store.'
      },
      verifiedStack: {
        ar: 'تطبيق ويب متجاوب · تكامل WhatsApp مباشر · استضافة Vercel',
        en: 'Responsive Web App · Direct WhatsApp Cart · Vercel Hosting'
      }
    }
  },
  {
    id: 'rawnaq',
    index: '03',
    filterGroup: '3d',
    layout: 'wide',
    surface: 'black',
    title: {
      ar: 'متجر رَوْنَـق للعطور الفاخرة 3D',
      en: 'Rawnaq 3D Luxury Perfumes'
    },
    client: 'Rawnaq Perfumes',
    category: {
      ar: 'تجربة 3D تفاعلية ومتجر عطور',
      en: '3D WebGL Storefront & Fragrance Boutique'
    },
    badgeType: {
      ar: 'تجربة 3D حية',
      en: 'Live 3D Experience'
    },
    short: {
      ar: 'تجربة عرض تفاعلية لبراند عطور فاخرة تضم زجاجة عطر ثلاثية الأبعاد قابلة للتدوير مع تأثير رذاذ، وسلة طلب مباشر عبر واتساب.',
      en: 'An interactive fragrance storefront featuring a rotatable 3D bottle with spray mist interaction paired with direct WhatsApp ordering.'
    },
    tags: {
      ar: ['زجاجة عطر 3D تفاعلية', 'سلة طلب واتساب', 'تأثيرات رش ورذاذ تفاعلية', 'واجهة ثلاثية الأبعاد'],
      en: ['Interactive 3D Bottle', 'WhatsApp Checkout', 'Interactive Spray Effects', 'WebGL Experience']
    },
    url: 'https://demo-perfume-sigma.vercel.app/',
    previewImg: '/projects/rawnaq-preview.jpg',
    accentColor: '#FFB800',
    status: {
      ar: 'نموذج تفاعلي حي (Live Showcase)',
      en: 'Live Interactive Showcase'
    },
    isLive: true,
    isDemo: true,
    caseStudy: {
      idea: {
        ar: 'تقديم العطور على الويب بطريقة حسية تختلف عن الصور الثابتة التقليدية، مع الحفاظ على بساطة الطلب عبر واتساب.',
        en: 'Presenting luxury fragrance digitally through tactile motion rather than flat product grids, while keeping ordering simple via WhatsApp.'
      },
      solution: {
        ar: 'بناء مشهد WebGL يتيح للمستخدم تدوير الزجاجة وتجربة تأثير الرذاذ مباشرة داخل المتصفح مع مسار طلب واضح ومختصر.',
        en: 'An in-browser 3D bottle presentation with interactive rotation and mist effects paired with a straightforward WhatsApp order flow.'
      },
      verifiedStack: {
        ar: 'Three.js / WebGL · واجهة عربية · استضافة Vercel',
        en: 'Three.js / WebGL · Arabic Interface · Vercel Hosting'
      }
    }
  },
  {
    id: 'elara',
    index: '04',
    filterGroup: '3d',
    layout: 'reverse',
    surface: 'sand',
    title: {
      ar: 'دار إيلارا للأزياء الراقية (ÉLARA)',
      en: 'ÉLARA Atelier Haute Couture'
    },
    client: 'ÉLARA Atelier',
    category: {
      ar: 'دار أزياء راقية وتجارة إلكترونية',
      en: 'Haute Couture & Quiet Luxury Storefront'
    },
    badgeType: {
      ar: 'نموذج متجر فاخر حي',
      en: 'Live Couture Showcase'
    },
    short: {
      ar: 'تجربة رقمية لدار أزياء بأسلوب الفخامة الهادئة (Quiet Luxury)، تضم مجموعات موسمية، إنترو سينمائي بـ Three.js، ودعم العربية والإنجليزية مع سلة تسوق وبحث سريع ⌘K.',
      en: 'A considered digital maison embodying quiet luxury. Includes seasonal collections, a cinematic Three.js intro, full EN/AR switching, bespoke shopping bag, wishlist, and ⌘K search.'
    },
    tags: {
      ar: ['فخامة هادئة Quiet Luxury', 'إنترو سينمائي Three.js', 'دعم ثنائي عربي وإنجليزي', 'سلة وWishlist وبحث ⌘K'],
      en: ['Quiet Luxury Direction', 'Cinematic Three.js Intro', 'Bilingual EN & AR', 'Bag, Wishlist & ⌘K Search']
    },
    url: 'https://elara-omardemo.vercel.app/',
    previewImg: '/projects/elara-preview.jpg',
    accentColor: '#C5A059',
    status: {
      ar: 'نموذج عرض تفاعلي حي',
      en: 'Live Interactive Showcase'
    },
    isLive: true,
    isDemo: true,
    caseStudy: {
      idea: {
        ar: 'صياغة تجربة تسوق أزياء راقية تعتمد على المساحات الهادئة والتايبوغرافي المتزن بدلاً من ازدحام المتاجر التقليدية.',
        en: 'Designing an editorial fashion storefront built around breathing room, measured typography, and understated composition.'
      },
      solution: {
        ar: 'بناء واجهة ثنائية اللغة (عربي/إنجليزي) مع إنترو سينمائي، قائمة تصفح للمجموعات، قائمة مفضلة، سلة تسوق، وبحث سريع باختصار ⌘K.',
        en: 'A bilingual EN/AR maison interface integrating a Three.js opening sequence, seasonal archive browsing, wishlist, shopping bag, and ⌘K instant search.'
      },
      verifiedStack: {
        ar: 'Three.js · واجهة ثنائية اللغة EN/AR · استضافة Vercel',
        en: 'Three.js · Bilingual EN/AR UI · Vercel Hosting'
      }
    }
  },
  {
    id: 'flowers',
    index: '05',
    filterGroup: '3d',
    layout: 'split',
    surface: 'ivory',
    title: {
      ar: 'بوتيك جاردان فيفانت للزهور',
      en: 'Jardin Vivant Haute Floriculture'
    },
    client: 'Jardin Vivant Paris',
    category: {
      ar: 'متجر زهور فاخرة 3D وتجربة تفاعلية',
      en: 'Luxury Florals & 3D Storefront'
    },
    badgeType: {
      ar: 'تجربة 3D حية',
      en: 'Live 3D Experience'
    },
    short: {
      ar: 'تجربة رقمية لبوتيك زهور فرنسي تضم بتلات وزهور 3D تفاعلية، كتالوج بوكيهات متنوعة، وخيار بناء بوكيه مخصص مع سلة وبحث ⌘K.',
      en: 'A digital floral boutique showcasing interactive 3D WebGL flora, curated bouquet collections, bespoke bouquet composition, and ⌘K catalog search.'
    },
    tags: {
      ar: ['زهور وبتلات 3D تفاعلية', 'سلة وبوكيهات مخصصة', 'شحن مبرد فاخر', 'كتالوج وبحث تفاعلي ⌘K'],
      en: ['Interactive 3D Flora', 'Bespoke Bouquet Builder', 'Chilled Delivery Flow', 'Interactive ⌘K Catalog']
    },
    url: 'https://flowers-pi-two.vercel.app/',
    previewImg: '/projects/flowers-preview.jpg',
    mobileImg: '/projects/flowers-mobile.jpg',
    accentColor: '#E11D48',
    status: {
      ar: 'مشروع تفاعلي حي',
      en: 'Live Interactive Website'
    },
    isLive: true,
    isDemo: true,
    caseStudy: {
      idea: {
        ar: 'استعراض البوكيهات وتجربة تنسيق الزهور بأسلوب بصري حيّ يعكس طبيعة العلامة الراقية على سطح المكتب والموبايل.',
        en: 'Capturing the delicacy of botanical arrangement through interactive motion across desktop and mobile screens.'
      },
      solution: {
        ar: 'تطوير واجهة بتلات ثلاثية الأبعاد تفاعلية مع حركة المؤشر، إلى جانب كتالوج منظم وتخصيص البوكيه وبحث سريع عن الأنواع.',
        en: 'Interactive WebGL petals responding to cursor movement, paired with structured bouquet categories, custom composition flow, and fast ⌘K search.'
      },
      verifiedStack: {
        ar: 'Three.js / WebGL · تصميم متجاوب للموبايل · استضافة Vercel',
        en: 'Three.js / WebGL · Responsive Mobile UI · Vercel Hosting'
      }
    }
  },
  {
    id: 'festival',
    index: '06',
    filterGroup: 'web',
    layout: 'reverse',
    surface: 'charcoal',
    title: {
      ar: 'حلواني فيستيفال فايف ستار',
      en: 'Festival Pastry 5-Star'
    },
    client: 'Festival Pastry',
    category: {
      ar: 'منيو ومطاعم',
      en: 'Food & Pastry'
    },
    badgeType: {
      ar: 'مشروع عميل حي',
      en: 'Live Client Project'
    },
    short: {
      ar: 'موقع لحلواني تورت وحلويات في الهرم يعرض الأصناف والأسعار وفروع المحل ويُسهّل الطلب أونلاين بواجهة خفيفة وسريعة على الموبايل.',
      en: 'A dedicated storefront for a cake and pastry shop in Haram, Cairo. Organizes menus, pricing, and branches so customers can browse and order swiftly from mobile.'
    },
    tags: {
      ar: ['منيو تورت تفاعلية', 'فروع ومواعيد', 'خفيف وسريع', 'طلب واتساب'],
      en: ['Interactive Menu', 'Branch Locator', 'Fast Loading', 'WhatsApp Order']
    },
    url: 'https://festival-fivestar.vercel.app/',
    previewImg: '/projects/festival-preview.jpg',
    secondaryImg: '/projects/festival.jpg',
    accentColor: '#F59E0B',
    status: {
      ar: 'مشروع نشط ويعمل لايف',
      en: 'Live Production Website'
    },
    isLive: true,
    isDemo: false,
    caseStudy: {
      idea: {
        ar: 'تمكين عملاء المحل من تصفح تشكيلة التورت والحلويات الشرقية والأسعار ومواقع الفروع بسهولة من هواتفهم دون تحميل ملفات PDF ثقيلة.',
        en: 'Giving local pastry customers an immediate way to browse cakes, prices, and branch locations on their phones without heavy PDF menus.'
      },
      solution: {
        ar: 'منيو ويب منظمة وسريعة التصفح مع أقسام واضحة لكل صنف، قائمة فروع ومواعيد العمل، وطلب مباشر عبر واتساب.',
        en: 'A crisp categorized digital menu highlighting pastries and pricing, paired with branch details and direct WhatsApp ordering.'
      },
      verifiedStack: {
        ar: 'تطبيق ويب متجاوب · تكامل WhatsApp مباشر · استضافة Vercel',
        en: 'Responsive Web App · Direct WhatsApp Ordering · Vercel Hosting'
      }
    }
  },
  {
    id: 'kayan',
    index: '07',
    filterGroup: 'web',
    layout: 'split',
    surface: 'black',
    title: {
      ar: 'كيان للأزياء العصرية',
      en: 'Kayan Luxury Fashion'
    },
    client: 'Kayan Clothes',
    category: {
      ar: 'براند أزياء وتجارة إلكترونية',
      en: 'Fashion & E-Commerce'
    },
    badgeType: {
      ar: 'متجر أزياء حي',
      en: 'Live Fashion Storefront'
    },
    short: {
      ar: 'منصة رقمية لبراند ملابس عصري تعرض الكولكشن بسلاسة عبر سلايدر تفاعلي، لوك بوك للأزياء، وسلة مشتريات فورية.',
      en: 'A contemporary apparel storefront presenting collections with an editorial lookbook slider, fluid transitions, and a streamlined shopping cart.'
    },
    tags: {
      ar: ['سلايدر كولكشن أنيق', 'لوك بوك أزياء فاخر', 'سلة مشتريات سلسة', 'تصميم مودرن راقي'],
      en: ['Lookbook Slider', 'Shopping Cart', 'Editorial Styling', 'Fluid Transitions']
    },
    url: 'https://kayan-clothes.vercel.app/',
    previewImg: '/projects/kayan-preview.jpg',
    portraitFrame: true,
    accentColor: '#E8A33D',
    status: {
      ar: 'مشروع نشط ويعمل لايف',
      en: 'Live Production Website'
    },
    isLive: true,
    isDemo: false,
    caseStudy: {
      idea: {
        ar: 'بناء واجهة تبرز طابع المجموعات الشبابية وتصوير اللوك بوك دون تشتيت المشتري عن اختيار المقاس وإتمام الطلب.',
        en: 'Framing contemporary apparel lookbooks with strong visual presence while keeping browsing and cart selection effortless.'
      },
      solution: {
        ar: 'عرض الكولكشن بتسلسل بصري نظيف مع سلايدر سلس وتجربة سلة مريحة متوافقة مع الهواتف.',
        en: 'Clean collection flow with responsive sliders, focused typography, and a mobile-friendly shopping cart experience.'
      },
      verifiedStack: {
        ar: 'تطبيق ويب متجاوب · واجهة Lookbook · استضافة Vercel',
        en: 'Responsive Web App · Lookbook UI · Vercel Hosting'
      }
    }
  },
  {
    id: 'elveranda',
    index: '08',
    filterGroup: 'web',
    layout: 'reverse',
    surface: 'ivory',
    title: {
      ar: 'مساحة عمل الڤراندا',
      en: 'El Veranda Coworking Hub'
    },
    client: 'El Veranda',
    category: {
      ar: 'مساحة عمل وحجوزات',
      en: 'Coworking & Booking'
    },
    badgeType: {
      ar: 'مشروع حي',
      en: 'Live Website'
    },
    short: {
      ar: 'موقع لمساحة عمل ومذاكرة في شبرا يوضح أسعار الساعات والباقات اليومية، غرف الاجتماعات، منيو الكافيه، والعنوان والمواعيد بشكل واضح.',
      en: 'Web presence for a coworking and study space in Shubra, Cairo featuring hourly rates, daily cap pricing, cafe menu, amenities, and clear location details.'
    },
    tags: {
      ar: ['حساب بالساعة', 'حجز غرف اجتماعات', 'تفاصيل باقات ومشروبات', 'موقع جغرافي دقيق'],
      en: ['Hourly Pricing', 'Room Booking', 'Amenities & Cafe Menu', 'Map & Hours']
    },
    url: 'https://elvaranda.vercel.app/',
    previewImg: '/projects/elvaranda-full-preview.jpg',
    secondaryImg: '/projects/elveranda.jpg',
    accentColor: '#2EE6FF',
    status: {
      ar: 'مشروع نشط ويعمل لايف',
      en: 'Live Production Website'
    },
    isLive: true,
    isDemo: false,
    caseStudy: {
      idea: {
        ar: 'الإجابة على أسئلة الزائر اليومية قبل الوصول: كم سعر الساعة، ما هي الغرف والمشروبات المتاحة، أين العنوان، ومواعيد العمل.',
        en: 'Answering every visitor question upfront: hourly rates, maximum daily cap, workspace amenities, cafe drinks, and directions.'
      },
      solution: {
        ar: 'صفحة واضحة تجمع نظام الأسعار والمنيو وصور المكان الحقيقية مع وصول فوري لواتساب للتواصل والحجز.',
        en: 'A clean informative layout combining real venue photography, transparent pricing cards, cafe menu, and instant WhatsApp contact.'
      },
      verifiedStack: {
        ar: 'واجهة ويب عربية RTL · استضافة Vercel',
        en: 'Arabic RTL Web UI · Vercel Hosting'
      }
    }
  },
  {
    id: 'xops',
    index: '09',
    filterGroup: 'demo',
    layout: 'wide',
    surface: 'charcoal',
    title: {
      ar: 'لاونج إكس أو بلايستيشن',
      en: 'XO PS Gaming Lounge'
    },
    client: 'XO PS Lounge',
    category: {
      ar: 'لاونج بلايستيشن ونظام حجوزات',
      en: 'Gaming Lounge & Booking System'
    },
    badgeType: {
      ar: 'ديمو تفاعلي حي · DEMO',
      en: 'Live Interactive Demo'
    },
    short: {
      ar: 'نموذج ديمو تفاعلي متكامل للاونج ألعاب وبلايستيشن يعرض حجز 15 غرفة معزولة، تفاصيل أجهزة PS5 ومكتبة الألعاب، ومنيو المشروبات والسناكس.',
      en: 'A live interactive demo platform for a gaming lounge showcasing online reservations across 15 soundproof rooms, PS5 game library, and cafe menu.'
    },
    tags: {
      ar: ['حجز 15 غرفة أونلاين', 'أجهزة PS5 ومكتبة ألعاب', 'تصميم Dark Mode عصري', 'قائمة كافيه وسناكس'],
      en: ['15 Rooms Booking', 'PS5 & Games Library', 'Modern Dark Mode', 'Cafe & Lounge Menu']
    },
    url: 'https://demoplaystaion-plum.vercel.app/',
    previewImg: '/projects/xops-preview.jpg',
    accentColor: '#C69255',
    status: {
      ar: 'نسخة ديمو تجريبية تفاعلية حية',
      en: 'Live Interactive Demo Build'
    },
    isLive: true,
    isDemo: true,
    caseStudy: {
      idea: {
        ar: 'تصور وتجربة نظام رقمي متكامل للاونج بلايستيشن يتيح للاعبين استعراض الغرف والأسعار والألعاب ومنيو الكافيه قبل الحجز.',
        en: 'Demonstrating an integrated booking experience where lounge guests inspect rooms, pricing, game library, and cafe offerings before reserving.'
      },
      solution: {
        ar: 'بناء نموذج ديمو كامل بوضع داكن واضح، تقسيم للغرف والأسعار، واستعراض سلس لقائمة المشروبات — مُشار إليه صراحةً داخل المشروع كنسخة تجريبية.',
        en: 'A dark-mode interactive demo clearly labeled as a demo build inside its interface, organizing 15 room options, PS5/PS4 specs, and lounge menu.'
      },
      verifiedStack: {
        ar: 'نموذج ويب تفاعلي Dark Mode · استضافة Vercel',
        en: 'Interactive Dark Mode Web Demo · Vercel Hosting'
      }
    }
  }
];

export const REAL_STATS = {
  totalProjects: PROJECTS_DATA.length, // 9
  liveClientProjects: PROJECTS_DATA.filter(p => !p.isDemo && !p.isNonCommercial).length,
  industriesCovered: {
    ar: 'تطبيقات إسلامية، أزياء، زهور، عطور 3D، إكسسوارات، حلويات، مساحات عمل، وجيمينج',
    en: 'Islamic Apps, Fashion, Florals, 3D Fragrances, Accessories, Pastry, Coworking & Gaming'
  }
};
