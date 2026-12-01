import { MenuCategory, MenuItem, Review } from '../types/menu';

// إعدادات التوصيل — يمكنك تعديل السعر أو الحد الأدنى أو المناطق من هنا بسهولة
export const DELIVERY_CONFIG = {
  deliveryFeeDzd: 200,
  freeDeliveryThresholdDzd: 2500,
  minOrderDzd: 600,
  estimatedTime: {
    ar: '25 - 35 دقيقة',
    fr: '25 - 35 min',
  },
  zones: {
    ar: 'باب الزوار، الدار البيضاء، المحمدية، برج الكيفان، الحميز',
    fr: 'Bab Ezzouar, Dar El Beïda, Mohammadia, Bordj El Kiffan, El Hamiz',
  },
};

export const RESTAURANT_INFO = {
  brandAr: 'فرمجلي',
  brandFr: 'Fromageli',
  whatsappNumber: '213672690470',
  displayPhone: '+213 672 69 04 70',
  addressAr: 'باب الزوار، الجزائر العاصمة',
  addressFr: 'Bab Ezzouar, Alger (16042)',
  coordinatesDisplay: '36°43\'02.1"N 3°11\'31.4"E',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.717250,3.192056',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=36.717250,3.192056&t=&z=16&ie=UTF8&iwloc=&output=embed',
  // ضع رابط تقييمات Google هنا عند توفره، أو اتركه فارغاً لإخفاء الزر تلقائياً
  googleReviewsUrl: '',
  social: {
    instagram: 'https://www.instagram.com/fromageli.dz/',
    facebook: 'https://www.facebook.com/fromageli.dz/',
    tiktok: 'https://www.tiktok.com/@fromageli.dz',
  },
  // بدل بصورة حقيقية
  heroImage: '/src/assets/images/hero_stuffed_kesra_1796136939638.jpg',
  hours: [
    {
      days: { ar: 'السبت - الخميس', fr: 'Samedi - Jeudi' },
      time: { ar: '11:00 - 00:00', fr: '11:00 - 00:00' },
    },
    {
      days: { ar: 'الجمعة', fr: 'Vendredi' },
      time: { ar: '14:00 - 00:00', fr: '14:00 - 00:00' },
    },
  ],
};

export const MENU_CATEGORIES: { id: MenuCategory; label: { ar: string; fr: string } }[] = [
  { id: 'all', label: { ar: 'الكل', fr: 'Tout' } },
  { id: 'kesra', label: { ar: 'كسرة محشية', fr: 'Kesra Farcie' } },
  { id: 'sandwich', label: { ar: 'ساندويتش 3 أجبان', fr: 'Trois Fromages' } },
  { id: 'extras', label: { ar: 'إضافات ومشروبات', fr: 'Extras & Boissons' } },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'kesra-viande-hachee',
    category: 'kesra',
    name: {
      ar: 'كسرة لحم مفروم و 3 أجبان',
      fr: 'Kesra Viande Hachée & 3 Fromages',
    },
    description: {
      ar: 'عجينة سميد مقرمشة محشوة بلحم بقري متبل مشوي على الصاج وبصل مكرمل مع صوص الثلاث أجبان الذائب.',
      fr: 'Galette de semoule croustillante farcie à la viande hachée grillée, oignons caramélisés et sauce trois fromages fondante.',
    },
    priceDzd: 650,
    // بدل بصورة حقيقية
    image: '/src/assets/images/kesra_viande_hachee_1796136940491.jpg',
    tag: { ar: 'الأكثر طلباً', fr: 'Best-seller' },
    isSignature: true,
  },
  {
    id: 'kesra-poulet-marine',
    category: 'kesra',
    name: {
      ar: 'كسرة دجاج متبّل وفرماج',
      fr: 'Kesra Poulet Mariné & Fromage',
    },
    description: {
      ar: 'شرائح صدر دجاج متبلة بالأعشاب والتوابل الخاصة، مشوية طازجة وغارقة في صوص الجبن الأبيض الكريمي.',
      fr: 'Émincé de poulet mariné aux herbes grillé à la plancha, nappé de crème fromagère onctueuse.',
    },
    priceDzd: 600,
    // بدل بصورة حقيقية
    image: '/src/assets/images/kesra_poulet_marine_1796136940633.jpg',
    isSignature: true,
  },
  {
    id: 'kesra-merguez',
    category: 'kesra',
    name: {
      ar: 'كسرة مرقاز حار وأجبان',
      fr: 'Kesra Merguez & Cheddar Fondu',
    },
    description: {
      ar: 'مرقاز تقليدي أصيل مشوي مع فلفل مشوي وهريسة منزلية خفيفة مع طبقة سخية من الشيدار والموزاريلا.',
      fr: 'Merguez artisanale grillée, poivrons rôtis, touche de harissa maison et généreux cheddar-mozzarella.',
    },
    priceDzd: 650,
    // بدل بصورة حقيقية
    image: '/src/assets/images/kesra_merguez_1796136941548.jpg',
    tag: { ar: 'نكهة جزائرية', fr: 'Spécialité maison' },
  },
  {
    id: 'kesra-royale-mixte',
    category: 'kesra',
    name: {
      ar: 'كسرة رويال ميكست فرمجلي',
      fr: 'Kesra Royale Mixte Fromageli',
    },
    description: {
      ar: 'مزيج مزدوج من اللحم المفروم والدجاج المتبل مع مضاعفة صوص الثلاث أجبان داخل كسرة ذهبية مقرمشة.',
      fr: 'Double garniture viande hachée et poulet mariné avec double ration de notre sauce 3 fromages signature.',
    },
    priceDzd: 850,
    // بدل بصورة حقيقية
    image: '/src/assets/images/kesra_royale_mixte_1796143662784.jpg',
    tag: { ar: 'حجم عائلي', fr: 'Format Royal' },
  },
  {
    id: 'sandwich-trois-fromages-special',
    category: 'sandwich',
    name: {
      ar: 'ساندويتش 3 أجبان سبيسيال',
      fr: 'Sandwich Trois Fromages Spécial',
    },
    description: {
      ar: 'خبز فرنسي محمص ومقرمش محشو بإسكالوب مقرمش وتدفق ساخن من الشيدار، الغرويير والموزاريلا.',
      fr: 'Pain artisan toasté garni d’escalope croustillante et d’un cœur coulant cheddar, gruyère et mozzarella.',
    },
    priceDzd: 700,
    // بدل بصورة حقيقية
    image: '/src/assets/images/sandwich_trois_fromages_1796136942559.jpg',
    tag: { ar: 'توقيع الشيف', fr: 'Signature' },
    isSignature: true,
  },
  {
    id: 'sandwich-steak-gratine',
    category: 'sandwich',
    name: {
      ar: 'ساندويتش ستيك مفروم غراتينيه',
      fr: 'Sandwich Steak Gratiné 3 Fromages',
    },
    description: {
      ar: 'ستيك لحم مفروم مشوي على اللهب مع طبقة جبن غراتينيه محمرة في الفرن وصوص الثوم المدخن.',
      fr: 'Steak haché grillé minute, gratiné au four sous une croûte trois fromages et sauce ail fumé.',
    },
    priceDzd: 750,
    // بدل بصورة حقيقية
    image: '/src/assets/images/sandwich_steak_gratine_1796143663099.jpg',
  },
  {
    id: 'sauce-fromagere-maison',
    category: 'extras',
    name: {
      ar: 'صوص فرماج منزلي + بطاطا مقرمشة',
      fr: 'Sauce Fromagère Maison & Frites',
    },
    description: {
      ar: 'كوب ساخن من خلطة الثلاث أجبان السرية يقدم مع بطاطا مقلية متبلة بالأعشاب.',
      fr: 'Bol généreux de notre sauce 3 fromages chaude servi avec frites dorées aux fines herbes.',
    },
    priceDzd: 350,
    // بدل بصورة حقيقية
    image: '/src/assets/images/sauce_fromagere_maison_1796136943585.jpg',
    tag: { ar: 'صوص منزلي', fr: 'Fait maison' },
  },
  {
    id: 'citronnade-maison',
    category: 'extras',
    name: {
      ar: 'عصير ليمون طازج بالنعناع',
      fr: 'Citronnade Fraîche Menthe',
    },
    description: {
      ar: 'ليموناضة باردة محضرة يومياً بالليمون الطبيعي وأوراق النعناع المنعشة.',
      fr: 'Citronnade artisanale pressée chaque matin avec menthe fraîche et glace pilée.',
    },
    priceDzd: 200,
    // بدل بصورة حقيقية
    image: '/src/assets/images/citronnade_menthe_dark_1796143662469.jpg',
  },
  {
    id: 'boisson-fraiche',
    category: 'extras',
    name: {
      ar: 'مشروب غازي بارد 33 سل',
      fr: 'Boisson Fraîche 33cl',
    },
    description: {
      ar: 'مشروب غازي مثلج (كولا، برتقال أو ليمون) لتكمل وجبتك.',
      fr: 'Boisson glacée au choix (Cola, Orange ou Citron) pour accompagner votre repas.',
    },
    priceDzd: 120,
    // بدل بصورة حقيقية
    image: '/src/assets/images/boisson_fraiche_dark_1796143664662.jpg',
  },
];

export const COMBO_OFFERS: MenuItem[] = [
  {
    id: 'combo-solo-fromageli',
    category: 'kesra',
    name: {
      ar: 'بوكس فرمجلي سولو',
      fr: 'Menu Solo Fromageli',
    },
    description: {
      ar: 'كسرة محشية (لحم أو دجاج) + بطاطا مقلية بصوص 3 أجبان + مشروب بارد 33 سل.',
      fr: '1 Kesra Farcie au choix + Frites sauce 3 fromages + 1 Boisson fraîche 33cl.',
    },
    priceDzd: 950,
    // بدل بصورة حقيقية
    image: '/src/assets/images/combo_solo_box_1796143664117.jpg',
    tag: { ar: 'وفر 120 دج', fr: 'Économie 120 DZD' },
  },
  {
    id: 'combo-duo-batna',
    category: 'sandwich',
    name: {
      ar: 'بوكس الثنائي الذهبي',
      fr: 'Pack Duo Trois Fromages',
    },
    description: {
      ar: '1 كسرة محشية لحم + 1 ساندويتش 3 أجبان سبيسيال + 2 صوص فرماج منزلي + 2 مشروب.',
      fr: '1 Kesra Viande + 1 Sandwich 3 Fromages Spécial + 2 Sauces Maison + 2 Boissons.',
    },
    priceDzd: 1850,
    // بدل بصورة حقيقية
    visualType: 'combo-duo',
    tag: { ar: 'الأفضل للمشاركة', fr: 'Idéal à deux' },
  },
  {
    id: 'combo-famille',
    category: 'kesra',
    name: {
      ar: 'وليمة فرمجلي العائلية',
      fr: 'Coffret Famille Fromageli',
    },
    description: {
      ar: '3 كسرة محشية متنوعة + 1 ساندويتش 3 أجبان + 2 بطاطا غارقة بالفرماج + 4 مشروبات.',
      fr: '3 Kesras Farcies variées + 1 Sandwich 3 Fromages + 2 Frites Cheddar + 4 Boissons.',
    },
    priceDzd: 3400,
    // بدل بصورة حقيقية
    visualType: 'combo-famille',
    tag: { ar: 'توصيل مجاني', fr: 'Livraison offerte' },
  },
];

export const WHY_PILLARS = [
  {
    number: '01',
    title: {
      ar: 'الكسرة التقليدية بلمسة عصرية',
      fr: 'La Kesra Traditionnelle Revisitée',
    },
    body: {
      ar: 'سميد ناعم معجون يومياً بزيت الزيتون، يُخبز على الصاج الساخن ليمنحك قرمشة ذهبية من الخارج وطراوة تذوب من الداخل.',
      fr: 'Semoule fine pétrie chaque matin à l’huile d’olive et saisie sur tôle brûlante : croûte dorée croustillante et cœur moelleux.',
    },
    metric: {
      ar: 'عجينة طازجة يومياً',
      fr: 'Pâte fraîche du jour',
    },
  },
  {
    number: '02',
    title: {
      ar: 'خلطة الأجبان الثلاثة (Trois Fromages)',
      fr: 'Notre Sauce Trois Fromages Signature',
    },
    body: {
      ar: 'توازن دقيق بين الشيدار المعتق، الغرويير الفرنسي، والموزاريلا الطازجة في صوص كريمي غني يغمر كل قضمة بالحرارة والنكهة.',
      fr: 'Équilibre exact entre cheddar affiné, gruyère fondant et mozzarella filante dans une sauce crémeuse servie brûlante.',
    },
    metric: {
      ar: 'أجبان طبيعية 100%',
      fr: '100% vrais fromages',
    },
  },
  {
    number: '03',
    title: {
      ar: 'نظافة وسرعة في التحضير',
      fr: 'Hygiène & Préparation Minute',
    },
    body: {
      ar: 'مطبخ مفتوح أمام الزبائن بمكونات منتقاة صباحاً ولحوم مشوية عند الطلب مباشرة لتصلك وجبتك ساخنة.',
      fr: 'Cuisine ouverte sous vos yeux, viandes sélectionnées le matin même et grillées à la commande pour une fraîcheur absolue.',
    },
    metric: {
      ar: 'تحضير عند الطلب',
      fr: 'Préparé à la commande',
    },
  },
];

export const HOW_TO_ORDER_STEPS = [
  {
    step: '01',
    title: {
      ar: 'اختار من المنيو',
      fr: 'Choisissez au menu',
    },
    description: {
      ar: 'تصفح أصناف الكسرة المحشية، ساندويتشات 3 أجبان أو البوكسات الموفرة.',
      fr: 'Parcourez nos Kesras farcies, sandwichs Trois Fromages ou formules combos.',
    },
  },
  {
    step: '02',
    title: {
      ar: 'أضف للسلة',
      fr: 'Ajoutez au panier',
    },
    description: {
      ar: 'اضغط على "+ أضف للطلب"، عدّل الكمية وأضف ملاحظاتك الخاصة بسهولة.',
      fr: 'Cliquez sur « + Ajouter », ajustez la quantité et précisez vos notes.',
    },
  },
  {
    step: '03',
    title: {
      ar: 'ابعت الطلب في واتساب',
      fr: 'Envoyez sur WhatsApp',
    },
    description: {
      ar: 'اكتب اسمك وعنوانك لتجهز رسالتك تلقائياً وترسلها مباشرة عبر واتساب.',
      fr: 'Renseignez nom et adresse puis envoyez votre commande prête sur WhatsApp.',
    },
  },
];

export const CUSTOMER_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: { ar: 'أمين ب.', fr: 'Amine B.' },
    neighborhood: { ar: 'باب الزوار، الجزائر العاصمة', fr: 'Bab Ezzouar, Alger' },
    rating: 5,
    orderedItem: { ar: 'كسرة لحم مفروم و 3 أجبان', fr: 'Kesra Viande & 3 Fromages' },
    quote: {
      ar: 'أول مرة نذوق كسرة محشية بهذه الخفة والقرمشة! صوص الفرماج سخون وغني بزاف وما هوش ثقيل.',
      fr: 'La meilleure kesra farcie de Bab Ezzouar ! Croustillante dehors, ultra fondante dedans avec une vraie sauce trois fromages généreuse.',
    },
  },
  {
    id: 'rev-2',
    author: { ar: 'سارة م.', fr: 'Sara M.' },
    neighborhood: { ar: 'الدار البيضاء، الجزائر العاصمة', fr: 'Dar El Beïda, Alger' },
    rating: 5,
    orderedItem: { ar: 'ساندويتش 3 أجبان سبيسيال', fr: 'Sandwich 3 Fromages Spécial' },
    quote: {
      ar: 'النظافة في المحل تفتح النفس والطلب عبر واتساب وصلني ساخن كأنه خرج للتو من الفرن.',
      fr: 'Hygiène impeccable et commande WhatsApp ultra rapide. Livré encore brûlant et croustillant.',
    },
  },
  {
    id: 'rev-3',
    author: { ar: 'ياسين ع.', fr: 'Yacine A.' },
    neighborhood: { ar: 'المحمدية، الجزائر العاصمة', fr: 'Mohammadia, Alger' },
    rating: 5,
    orderedItem: { ar: 'كسرة مرقاز حار وبوكس الثنائي', fr: 'Kesra Merguez & Pack Duo' },
    quote: {
      ar: 'كسرة المرقاز مع الشيدار الذائب بنة حقيقية، والكمية مشبعة جداً مقارنة بالسعر. خدمة سريعة.',
      fr: 'La Kesra Merguez au cheddar fondu est délicieuse. Portions très généreuses pour le prix et accueil chaleureux.',
    },
  },
];
