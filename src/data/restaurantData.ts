import { BatnaLandmark, MenuCategory, MenuItem, Review } from '../types/menu';

export const RESTAURANT_INFO = {
  brandAr: 'فرمجلي',
  brandFr: 'Fromageli',
  whatsappNumber: '213550123456',
  displayPhone: '+213 550 12 34 56',
  addressAr: 'شارع الاستقلال، حي الممرات بن بولعيد، باتنة 05000، الجزائر',
  addressFr: 'Avenue de l’Indépendance, Allées Ben Boulaïd, Batna 05000, Algérie',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=35.5559,6.1741',
  heroImage: '/src/assets/images/hero_stuffed_kesra_1796136939638.jpg',
  hours: [
    {
      days: { ar: 'السبت - الخميس', fr: 'Samedi - Jeudi' },
      time: { ar: '11:00 صباحاً - 12:00 ليلاً', fr: '11:00 - 00:00' },
    },
    {
      days: { ar: 'الجمعة', fr: 'Vendredi' },
      time: { ar: '2:00 ظهراً - 12:00 ليلاً', fr: '14:00 - 00:00' },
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
      ar: 'مرقاز باتني أصيل مشوي مع فلفل مشوي وهريسة تقليدية خفيفة مع طبقة سخية من الشيدار والموزاريلا.',
      fr: 'Merguez artisanale grillée, poivrons rôtis, touche de harissa maison et généreux cheddar-mozzarella.',
    },
    priceDzd: 650,
    image: '/src/assets/images/kesra_merguez_1796136941548.jpg',
    tag: { ar: 'نكهة باتنية', fr: 'Spécialité locale' },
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
    image: '/src/assets/images/hero_stuffed_kesra_1796136939638.jpg',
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
    image: '/src/assets/images/kesra_viande_hachee_1796136940491.jpg',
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
    visualType: 'drink-citron',
  },
  {
    id: 'boisson-fraiche',
    category: 'extras',
    name: {
      ar: 'مشروب غازي بارد 33 سل',
      fr: 'Boisson Fraîche 33cl',
    },
    description: {
      ar: 'علبة مشروب غازي مثلج (كولا، برتقال أو ليمون) لتكمل وجبتك.',
      fr: 'Canette glacée au choix (Cola, Orange ou Citron) pour accompagner votre repas.',
    },
    priceDzd: 120,
    visualType: 'drink-soda',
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
    image: '/src/assets/images/kesra_viande_hachee_1796136940491.jpg',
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
    image: '/src/assets/images/sandwich_trois_fromages_1796136942559.jpg',
    tag: { ar: 'الأفضل للمشاركة', fr: 'Idéal à deux' },
  },
  {
    id: 'combo-famille',
    category: 'kesra',
    name: {
      ar: 'وليمة فرمجلي العائلية',
      fr: 'Coffret Famille Batna',
    },
    description: {
      ar: '3 كسرة محشية متنوعة + 1 ساندويتش 3 أجبان + 2 بطاطا غارقة بالفرماج + 4 مشروبات.',
      fr: '3 Kesras Farcies variées + 1 Sandwich 3 Fromages + 2 Frites Cheddar + 4 Boissons.',
    },
    priceDzd: 3400,
    image: '/src/assets/images/hero_stuffed_kesra_1796136939638.jpg',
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
      ar: 'عجينة طازجة كل ساعتين',
      fr: 'Pâte fraîche toutes les 2h',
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
      ar: 'أجبان طبيعية 100% بدون بدائل',
      fr: '100% vrais fromages affinés',
    },
  },
  {
    number: '03',
    title: {
      ar: 'نظافة وسرعة في التحضير',
      fr: 'Hygiène Irréprochable & Service Minute',
    },
    body: {
      ar: 'مطبخ مفتوح أمام الزبائن بمكونات منتقاة صباحاً ولحوم مشوية عند الطلب مباشرة لتصلك وجبتك ساخنة في دقائق.',
      fr: 'Cuisine ouverte sous vos yeux, viandes sélectionnées le matin même et grillées à la commande pour une fraîcheur absolue.',
    },
    metric: {
      ar: 'متوسط التحضير 8 دقائق',
      fr: 'Préparation moyenne : 8 min',
    },
  },
];

export const CUSTOMER_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: { ar: 'أمين بوزيدي', fr: 'Amine Bouzidi' },
    neighborhood: { ar: 'حي الممرات، باتنة', fr: 'Allées Ben Boulaïd, Batna' },
    rating: 5,
    orderedItem: { ar: 'كسرة لحم مفروم و 3 أجبان', fr: 'Kesra Viande & 3 Fromages' },
    quote: {
      ar: 'أول مرة نذوق كسرة محشية بهذه الخفة والقرمشة! صوص الفرماج سخون وغني بزاف وما هوش ثقيل. صار عنواني الأول في باتنة.',
      fr: 'La meilleure kesra farcie de Batna ! Croustillante dehors, ultra fondante dedans avec une vraie sauce trois fromages généreuse.',
    },
  },
  {
    id: 'rev-2',
    author: { ar: 'سارة مخلوفي', fr: 'Sara Makhloufi' },
    neighborhood: { ar: 'حي كشيدة، باتنة', fr: 'Kechida, Batna' },
    rating: 5,
    orderedItem: { ar: 'ساندويتش 3 أجبان سبيسيال', fr: 'Sandwich 3 Fromages Spécial' },
    quote: {
      ar: 'النظافة في المحل تفتح النفس والطلب عبر واتساب وصلني في أقل من 25 دقيقة ساخن كأنه خرج للتو من الفرن.',
      fr: 'Hygiène impeccable et commande WhatsApp ultra rapide. Livré en 25 minutes à Kechida encore brûlant et croustillant.',
    },
  },
  {
    id: 'rev-3',
    author: { ar: 'ياسين بن علي', fr: 'Yacine Benali' },
    neighborhood: { ar: 'بوعقال، باتنة', fr: 'Bouakal, Batna' },
    rating: 5,
    orderedItem: { ar: 'كسرة مرقاز حار وبوكس الثنائي', fr: 'Kesra Merguez & Pack Duo' },
    quote: {
      ar: 'كسرة المرقاز مع الشيدار الذائب عالم ثاني، والكمية مشبعة جداً مقارنة بالسعر. فريق محترم وخدمة سريعة.',
      fr: 'La Kesra Merguez au cheddar fondu est incroyable. Portions très généreuses pour le prix et accueil chaleureux.',
    },
  },
];

export const BATNA_LANDMARKS: BatnaLandmark[] = [
  {
    id: 'fromageli',
    name: { ar: 'مطعم فرمجلي (موقعنا)', fr: 'Fromageli (Notre Adresse)' },
    distance: { ar: 'شارع الاستقلال، الممرات', fr: 'Avenue de l’Indépendance' },
    x: 52,
    y: 48,
  },
  {
    id: 'theatre',
    name: { ar: 'المسرح الجهوي باتنة', fr: 'Théâtre Régional de Batna' },
    distance: { ar: '3 دقائق سيراً (240 م)', fr: '3 min à pied (240 m)' },
    x: 34,
    y: 35,
  },
  {
    id: 'university',
    name: { ar: 'جامعة باتنة 1 (الحاج لخضر)', fr: 'Université Batna 1' },
    distance: { ar: '6 دقائق بالسيارة (2.1 كم)', fr: '6 min en voiture (2,1 km)' },
    x: 78,
    y: 28,
  },
  {
    id: 'mosque',
    name: { ar: 'مسجد أول نوفمبر', fr: 'Mosquée 1er Novembre' },
    distance: { ar: '4 دقائق بالسيارة (1.4 كم)', fr: '4 min en voiture (1,4 km)' },
    x: 24,
    y: 60,
  },
];
