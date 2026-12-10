export type SkinType = "dry" | "oily" | "sensitive" | "all";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  author: string;
  date: string;
  rating: number;
  comment: string;
  isDemoSample?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  categorySlug: string;
  categoryName: string;
  brand: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  volume: string;
  skinTypes: SkinType[];
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isHerbalHealth?: boolean;
  badge?: string;
  image: string;
  gallery: string[];
  description: string;
  benefits: string[];
  ingredients: string[];
  howToUse: string[];
  traditionalUses?: string[];
  scientificNotes?: string[];
  specifications: ProductSpec[];
  reviews: ProductReview[];
}

export const BRANDS = ["پادما", "طبیعت سبز", "گل‌بهار"] as const;

export const SKIN_TYPE_LABELS: Record<SkinType, string> = {
  dry: "پوست خشک",
  oily: "پوست چرب",
  sensitive: "پوست حساس",
  all: "همه انواع پوست",
};

export const PRODUCTS: Product[] = [
  {
    id: "prod-rosewater",
    slug: "golab-tabii-organic-padma",
    name: "گلاب طبیعی و ارگانیک پادما",
    tagline: "طراوت طبیعت برای پوست شما",
    categorySlug: "skincare",
    categoryName: "زیبایی و مراقبت پوست",
    brand: "پادما",
    price: 199000,
    originalPrice: 249000,
    discountPercent: 20,
    rating: 4.8,
    reviewCount: 128,
    inStock: true,
    volume: "۱۰۰ میلی‌لیتر",
    skinTypes: ["all", "sensitive", "dry"],
    isFeatured: false,
    isBestSeller: true,
    isHerbalHealth: true,
    badge: "پرطرفدار",
    image: "/images/prod-rosewater.jpg",
    gallery: [
      "/images/prod-rosewater.jpg",
      "/images/prod-rose-oil.jpg",
      "/images/prod-rose-soap.jpg",
      "/images/brand-mortar-pestle.jpg",
    ],
    description:
      "گلاب طبیعی پادما، عصاره‌ای خالص و معطر از گل‌های محمدی دست‌چین‌شده در بامداد بهار است که با روش تقطیر ملایم و بدون هیچ‌گونه اسانس مصنوعی یا نگهدارنده شیمیایی تهیه می‌شود. این تونر طبیعی برای شادابی پوست، ایجاد حس آرامش و طراوت روزانه بسیار مناسب است.",
    benefits: [
      "مرطوب‌کننده و شاداب‌کننده طبیعی پوست",
      "آرام‌بخش و نشاط‌آور با رایحه طبیعی گل محمدی",
      "مناسب برای انواع پوست از جمله پوست‌های حساس",
      "فاقد الکل، پارابن و اسانس‌های مصنوعی",
    ],
    ingredients: [
      "عصاره تقطیرشده گلبرگ‌های تازه گل محمدی (Rosa damascena)",
      "آب چشمه تصفیه‌شده در فرآیند تقطیر سنتی",
    ],
    howToUse: [
      "پس از شست‌وشوی صورت، مقدار مناسبی از گلاب را روی پد پنبه‌ای تمیز بریزید و به آرامی روی پوست بکشید.",
      "می‌توانید در طول روز به عنوان میست شاداب‌کننده روی پوست اسپری کنید.",
      "در جای خنک و دور از نور مستقیم خورشید نگهداری شود.",
    ],
    traditionalUses: [
      "در منابع طب سنتی ایران، گلاب به عنوان مفرح، آرام‌بخش و خنک‌کننده ملایم پوست و ذهن شناخته شده است.",
      "به صورت سنتی برای تسکین خستگی چشم و ایجاد طراوت در هوای گرم به کار می‌رفته است.",
    ],
    scientificNotes: [
      "مطالعات آزمایشگاهی نشان می‌دهند ترکیبات فنولی موجود در عصاره گل محمدی دارای خاصیت آنتی‌اکسیدانی و تسکین‌دهنده ملایم پوستی هستند.",
      "این محصول آرایشی-مراقبتی است و جایگزین درمان‌های تخصصی پزشکی برای بیماری‌های پوستی نیست.",
    ],
    specifications: [
      { label: "حجم", value: "۱۰۰ میلی‌لیتر" },
      { label: "نوع بسته‌بندی", value: "بطری شیشه‌ای شفاف با درپوش طلایی" },
      { label: "مناسب برای", value: "انواع پوست (خشک، مختلط، حساس)" },
      { label: "روش تولید", value: "تقطیر سنتی با بخار ملایم" },
      { label: "ماندگاری پس از باز شدن", value: "۱۲ ماه در جای خنک" },
    ],
    reviews: [
      {
        id: "rev-1",
        author: "سارا م. (نمونه نمایشی)",
        date: "۱۴۰۴/۰۹/۱۲",
        rating: 5,
        comment:
          "رایحه‌اش کاملاً طبیعی و ملایم است و اصلاً بوی اسانس ندارد. بعد از شست‌وشوی صورت خیلی حس تازگی به پوست می‌دهد.",
        isDemoSample: true,
      },
      {
        id: "rev-2",
        author: "نگار ک. (نمونه نمایشی)",
        date: "۱۴۰۴/۰۸/۲۷",
        rating: 5,
        comment:
          "بسته‌بندی شیشه‌ای بسیار شیک و باکیفیتی دارد. روی پوست حساس من هیچ قرمزی یا سوزشی ایجاد نکرد.",
        isDemoSample: true,
      },
    ],
  },
  {
    id: "prod-supplement",
    slug: "mokamel-giahi-taghviyat-badan",
    name: "مکمل گیاهی تقویت بدن",
    tagline: "ترکیب گیاهان بومی برای همراهی با نشاط روزانه",
    categorySlug: "herbal-medicine",
    categoryName: "داروهای گیاهی",
    brand: "پادما",
    price: 399000,
    originalPrice: 499000,
    discountPercent: 20,
    rating: 4.7,
    reviewCount: 64,
    inStock: true,
    volume: "۶۰ کپسول گیاهی",
    skinTypes: ["all"],
    isFeatured: true,
    isBestSeller: true,
    isHerbalHealth: true,
    image: "/images/prod-supplement.jpg",
    gallery: [
      "/images/prod-supplement.jpg",
      "/images/brand-mortar-pestle.jpg",
      "/images/prod-herbal-tea.jpg",
    ],
    description:
      "فرآورده گیاهی پادما با ترکیبی متعادل از عصاره خشک ریشه شیرین‌بیان، بابونه، بادرنجبویه و زنجبیل تهیه شده است تا در کنار تغذیه سالم و استراحت کافی، به حفظ سرزندگی روزانه کمک کند.",
    benefits: [
      "تهیه‌شده از پودر و عصاره گیاهان منتخب و خالص",
      "کپسول‌های با پوشش گیاهی و بدون رنگ مصنوعی",
      "شفافیت کامل در فهرست ترکیبات و مقدار مصرف",
      "مناسب برای همراهی با سبک زندگی سالم و پرتحرک",
    ],
    ingredients: [
      "عصاره خشک بادرنجبویه (Melissa officinalis)",
      "پودر ریشه زنجبیل خالص (Zingiber officinale)",
      "عصاره گل بابونه شیرازی (Matricaria chamomilla)",
      "کپسول سلولزی گیاهی",
    ],
    howToUse: [
      "روزانه ۱ تا ۲ کپسول همراه با یک لیوان آب ولرم پس از وعده غذایی مصرف شود.",
      "در دوران بارداری، شیردهی یا همزمان با مصرف داروهای نسخه‌ای، پیش از مصرف با پزشک یا داروساز مشورت کنید.",
    ],
    traditionalUses: [
      "در متون طب سنتی ایرانی، گیاهانی مانند زنجبیل و بادرنجبویه برای کمک به رفع خستگی، تقویت قوای عمومی و ایجاد نشاط به کار رفته‌اند.",
    ],
    scientificNotes: [
      "گیاهان موجود در این ترکیب منبع طبیعی پلی‌فنول‌ها و ترکیبات آروماتیک هستند؛ با این حال این فرآورده یک مکمل گیاهی است و برای تشخیص، پیشگیری یا درمان هیچ بیماری طراحی نشده است.",
    ],
    specifications: [
      { label: "تعداد در بسته", value: "۶۰ عدد کپسول گیاهی" },
      { label: "بسته‌بندی", value: "شیشه کهربایی محافظ در برابر نور" },
      { label: "شرایط نگهداری", value: "جای خشک و خنک، دور از دسترس کودکان" },
      { label: "گروه مصرف", value: "بزرگسالان" },
    ],
    reviews: [
      {
        id: "rev-3",
        author: "امیرحسین ر. (نمونه نمایشی)",
        date: "۱۴۰۴/۰۹/۰۳",
        rating: 5,
        comment:
          "شفافیت توضیحات ترکیبات و تفکیک نکات سنتی از علمی برایم خیلی ارزشمند بود. بسته‌بندی شیشه‌ای تیره هم کیفیت بالایی دارد.",
        isDemoSample: true,
      },
    ],
  },
  {
    id: "prod-moisturizer",
    slug: "kerem-martoub-konande-tabii",
    name: "کرم مرطوب‌کننده طبیعی",
    tagline: "آبرسانی عمیق و لطافت ابریشمی با عصاره زیتون و بابونه",
    categorySlug: "skincare",
    categoryName: "زیبایی و مراقبت پوست",
    brand: "پادما",
    price: 399000,
    rating: 4.8,
    reviewCount: 95,
    inStock: true,
    volume: "۵۰ میلی‌لیتر",
    skinTypes: ["dry", "sensitive", "all"],
    isFeatured: true,
    isBestSeller: true,
    image: "/images/prod-cream-jar.jpg",
    gallery: [
      "/images/prod-cream-jar.jpg",
      "/images/prod-antiaging-cream.jpg",
      "/images/prod-rosewater.jpg",
    ],
    description:
      "کرم مرطوب‌کننده طبیعی پادما با بافت سبک و جذب سریع، سرشار از روغن زیتون بکر، شی‌باتر، عصاره بابونه و ویتامین E است. بدون ایجاد حس سنگینی یا چربی اضافه، سد رطوبتی پوست را تقویت کرده و لطافتی ماندگار به آن می‌بخشد.",
    benefits: [
      "آبرسانی مؤثر و جلوگیری از خشکی و کشیدگی پوست",
      "بافت سبک، غیرکومدوژنیک و با جذب سریع",
      "غنی‌شده با روغن زیتون بکر و عصاره آرام‌بخش بابونه",
      "فاقد پارابن، سیلیکون و عطرهای مصنوعی سنگین",
    ],
    ingredients: [
      "روغن زیتون بکر پرس سرد",
      "کره شی‌باتر تصفیه‌نشده",
      "عصاره گل بابونه و آلوئه‌ورا",
      "گلیسیرین گیاهی و ویتامین E طبیعی",
    ],
    howToUse: [
      "صبح و شب مقدار مناسبی از کرم را روی پوست تمیز صورت و گردن بزنید.",
      "با حرکات ملایم و رو به بالا ماساژ دهید تا کاملاً جذب شود.",
    ],
    specifications: [
      { label: "حجم", value: "۵۰ میلی‌لیتر" },
      { label: "نوع پوست", value: "خشک، نرمال و حساس" },
      { label: "بسته‌بندی", value: "جار شیشه‌ای مات" },
      { label: "بافت", value: "کرم نرم و سبک" },
    ],
    reviews: [
      {
        id: "rev-4",
        author: "مریم الف. (نمونه نمایشی)",
        date: "۱۴۰۴/۰۹/۱۸",
        rating: 5,
        comment:
          "خیلی سریع جذب می‌شود و پوست خشک من را تا شب نرم نگه می‌دارد. بوی بسیار ملایم و گیاهی دارد.",
        isDemoSample: true,
      },
    ],
  },
  {
    id: "prod-rose-oil",
    slug: "roghan-sourat-gol-sorkh",
    name: "روغن صورت گل سرخ",
    tagline: "تغذیه‌کننده و درخشان‌کننده طبیعی پوست صورت",
    categorySlug: "oils-extracts",
    categoryName: "روغن‌ها و عصاره‌های گیاهی",
    brand: "پادما",
    price: 399000,
    rating: 4.9,
    reviewCount: 82,
    inStock: true,
    volume: "۳۰ میلی‌لیتر",
    skinTypes: ["dry", "all", "sensitive"],
    isFeatured: true,
    isBestSeller: true,
    image: "/images/prod-rose-oil.jpg",
    gallery: [
      "/images/prod-rose-oil.jpg",
      "/images/prod-rosewater.jpg",
      "/images/prod-hair-elixir.jpg",
    ],
    description:
      "روغن صورت گل سرخ پادما حاصل خیساندن آرام گلبرگ‌های تازه گل محمدی در روغن جوجوبا و بادام شیرین پرس سرد است. این اکسیر سبک به نرمی، شفافیت و تغذیه پوست کمک کرده و برای روتین شبانه و ماساژ صورت فوق‌العاده است.",
    benefits: [
      "تغذیه‌کننده عمیق با اسیدهای چرب مفید گیاهی",
      "افزایش لطافت و درخشش طبیعی پوست‌های کدر و خسته",
      "مناسب برای ماساژ ملایم صورت (گواشا و یوگای صورت)",
      "۱۰۰٪ گیاهی و تهیه‌شده به روش پرس سرد",
    ],
    ingredients: [
      "روغن جوجوبای طلایی پرس سرد",
      "روغن بادام شیرین خالص",
      "عصاره روغنی گلبرگ گل محمدی (Rosa damascena)",
      "توکوفرول (ویتامین E گیاهی)",
    ],
    howToUse: [
      "شب‌ها ۳ تا ۴ قطره روی پوست کمی مرطوب (ترجیحاً پس از اسپری گلاب) بچکانید.",
      "با نوک انگشتان به آرامی روی گونه‌ها، پیشانی و گردن ماساژ دهید.",
    ],
    specifications: [
      { label: "حجم", value: "۳۰ میلی‌لیتر" },
      { label: "نوع بطری", value: "شیشه کهربایی قطره‌چکان‌دار" },
      { label: "روش استخراج", value: "پرس سرد و خیساندن گیاهی" },
      { label: "مناسب برای", value: "پوست خشک، نرمال و کدر" },
    ],
    reviews: [
      {
        id: "rev-5",
        author: "پریسا ش. (نمونه نمایشی)",
        date: "۱۴۰۴/۰۹/۱۰",
        rating: 5,
        comment:
          "با چند قطره شب‌ها استفاده می‌کنم، صبح پوستم کاملاً نرم و شفاف است و اصلا حس چرب و سنگین ندارد.",
        isDemoSample: true,
      },
    ],
  },
  {
    id: "prod-herbal-tea",
    slug: "damnoush-arameshbakhsh-giahi",
    name: "دمنوش آرامش‌بخش گیاهی",
    tagline: "ترکیب معطر بابونه، اسطوخودوس و بهارنارنج",
    categorySlug: "wellness",
    categoryName: "سلامت و تندرستی",
    brand: "گل‌بهار",
    price: 89000,
    originalPrice: 137000,
    discountPercent: 35,
    rating: 4.8,
    reviewCount: 114,
    inStock: true,
    volume: "۸۰ گرم (۲۰ وعده)",
    skinTypes: ["all"],
    isFeatured: true,
    isBestSeller: true,
    isHerbalHealth: true,
    image: "/images/prod-herbal-tea.jpg",
    gallery: [
      "/images/prod-herbal-tea.jpg",
      "/images/brand-mortar-pestle.jpg",
      "/images/promo-spring-flowers.jpg",
    ],
    description:
      "دمنوش آرامش‌بخش گیاهی گل‌بهار از ترکیب گل کامل بابونه، غنچه‌های اسطوخودوس، بهارنارنج شیراز و برگ بادرنجبویه آماده شده است؛ نوشیدنی گرم و بدون کافئین برای پایان آرام یک روز پرمشغله.",
    benefits: [
      "کاملاً بدون کافئین و مناسب برای ساعات عصر و شب",
      "تهیه‌شده از گل‌ها و برگ‌های کامل (نه پودر و ضایعات)",
      "عطر و طعم طبیعی، ملایم و دلپذیر",
      "بسته‌بندی بهداشتی حافظ عطر و طراوت گیاهان",
    ],
    ingredients: [
      "گل کامل بابونه شیرازی",
      "بهارنارنج خشک‌شده در سایه",
      "گل اسطوخودوس",
      "برگ بادرنجبویه و نعناع فلفلی",
    ],
    howToUse: [
      "یک قاشق غذاخوری از دمنوش را در قوری بریزید و یک لیوان آب ۸۵ درجه اضافه کنید.",
      "درِ قوری را ببندید و ۸ تا ۱۰ دقیقه زمان دهید تا دم بکشد.",
      "در صورت تمایل با کمی عسل طبیعی میل کنید.",
    ],
    traditionalUses: [
      "در سنت نوشیدنی‌های گیاهی ایران، بهارنارنج، بابونه و بادرنجبویه برای آرامش اعصاب و کمک به استراحت شبانه بسیار محبوب هستند.",
    ],
    scientificNotes: [
      "بابونه و اسطوخودوس در پژوهش‌های متعدد به عنوان گیاهان معطر آرام‌بخش ملایم بررسی شده‌اند، اما این دمنوش یک نوشیدنی غذایی است و جایگزین درمان اختلالات خواب یا اضطراب نیست.",
    ],
    specifications: [
      { label: "وزن خالص", value: "۸۰ گرم" },
      { label: "تعداد وعده", value: "حدود ۲۰ فنجان" },
      { label: "کافئین", value: "فاقد کافئین" },
      { label: "روش خشک‌کردن", value: "خشک‌شده در سایه برای حفظ اسانس" },
    ],
    reviews: [
      {
        id: "rev-6",
        author: "حسین ن. (نمونه نمایشی)",
        date: "۱۴۰۴/۰۹/۱۴",
        rating: 5,
        comment:
          "عطر بهارنارنج و بابونه‌اش فوق‌العاده است و کیفیت گل‌ها کاملاً سالم و تمیز است.",
        isDemoSample: true,
      },
    ],
  },
  {
    id: "prod-rose-soap",
    slug: "saboun-giahi-gol-sorkh",
    name: "صابون گیاهی گل سرخ",
    tagline: "شوینده ملایم دست‌ساز با گلبرگ گل محمدی و روغن زیتون",
    categorySlug: "natural-care",
    categoryName: "محصولات طبیعی و مراقبتی",
    brand: "پادما",
    price: 149000,
    originalPrice: 199000,
    discountPercent: 25,
    rating: 4.7,
    reviewCount: 73,
    inStock: true,
    volume: "۱۰۰ گرم",
    skinTypes: ["all", "sensitive", "dry"],
    isFeatured: false,
    isBestSeller: true,
    image: "/images/prod-rose-soap.jpg",
    gallery: [
      "/images/prod-rose-soap.jpg",
      "/images/prod-rosewater.jpg",
      "/images/prod-cream-jar.jpg",
    ],
    description:
      "صابون گیاهی گل سرخ پادما به روش سنتی فرآیند سرد (Cold Process) با روغن زیتون، روغن نارگیل، خاک رس صورتی و گلبرگ‌های خردشده گل محمدی ساخته می‌شود تا ضمن پاک‌سازی ملایم، رطوبت طبیعی پوست حفظ شود.",
    benefits: [
      "پاک‌سازی ملایم بدون خشک کردن پوست",
      "حاوی گلیسیرین طبیعی حاصل از فرآیند صابون‌سازی سرد",
      "فاقد سولفات (SLS/SLES) و رنگ‌های مصنوعی",
      "مناسب برای شست‌وشوی روزانه دست، صورت و بدن",
    ],
    ingredients: [
      "روغن زیتون بکر و روغن نارگیل",
      "کره شی‌باتر",
      "خاک رس صورتی معدنی و گلبرگ خشک گل محمدی",
      "گلاب طبیعی",
    ],
    howToUse: [
      "صابون را با آب ولرم کف کنید و به آرامی روی پوست مرطوب ماساژ دهید، سپس آبکشی نمایید.",
      "برای دوام بیشتر، پس از استفاده روی جاصابونی مشبک و خشک قرار دهید.",
    ],
    specifications: [
      { label: "وزن", value: "۱۰۰ گرم" },
      { label: "روش ساخت", value: "دست‌ساز به روش سرد" },
      { label: "نوع پوست", value: "همه انواع پوست" },
      { label: "رایحه", value: "طبیعی گل محمدی" },
    ],
    reviews: [],
  },
  {
    id: "prod-antiaging",
    slug: "kerem-zed-chorouk-tabii",
    name: "کرم ضد چروک طبیعی",
    tagline: "کمک به حفظ قوام و شادابی پوست با عصاره بابونه و آرگان",
    categorySlug: "skincare",
    categoryName: "زیبایی و مراقبت پوست",
    brand: "طبیعت سبز",
    price: 399000,
    originalPrice: 469000,
    discountPercent: 15,
    rating: 4.8,
    reviewCount: 57,
    inStock: true,
    volume: "۵۰ میلی‌لیتر",
    skinTypes: ["dry", "all"],
    isFeatured: false,
    isBestSeller: true,
    image: "/images/prod-antiaging-cream.jpg",
    gallery: [
      "/images/prod-antiaging-cream.jpg",
      "/images/prod-cream-jar.jpg",
      "/images/prod-rose-oil.jpg",
    ],
    description:
      "کرم مراقبتی ضد چروک طبیعت سبز با ترکیب روغن آرگان، عصاره انار، چای سبز و هیالورونیک اسید با منشأ گیاهی به حفظ نرمی، رطوبت و لطافت پوست‌های نیازمند مراقبت بیشتر کمک می‌کند.",
    benefits: [
      "سرشار از ترکیبات آنتی‌اکسیدان گیاهی (انار و چای سبز)",
      "آبرسانی عمیق برای کاهش ظاهر خطوط ناشی از خشکی",
      "بافت مخملی و مناسب استفاده شبانه و روزانه",
      "بدون پارابن و روغن‌های معدنی",
    ],
    ingredients: [
      "روغن هسته انار و روغن آرگان",
      "عصاره چای سبز و گل بابونه",
      "هیالورونات سدیم با منشأ تخمیری گیاهی",
      "ویتامین E و اسکوالان گیاهی",
    ],
    howToUse: [
      "شب‌ها پس از پاک‌سازی پوست، مقدار کافی از کرم را روی صورت و گردن ماساژ دهید.",
    ],
    specifications: [
      { label: "حجم", value: "۵۰ میلی‌لیتر" },
      { label: "برند", value: "طبیعت سبز" },
      { label: "نوع پوست", value: "پوست خشک و نرمال" },
      { label: "زمان مصرف", value: "صبح و شب" },
    ],
    reviews: [],
  },
  {
    id: "prod-serum",
    slug: "serom-javansaz-giahi",
    name: "سرم جوانساز گیاهی",
    tagline: "اکسیر متمرکز گیاهی برای طراوت و یکدستی پوست",
    categorySlug: "skincare",
    categoryName: "زیبایی و مراقبت پوست",
    brand: "پادما",
    price: 429000,
    originalPrice: 505000,
    discountPercent: 15,
    rating: 4.6,
    reviewCount: 49,
    inStock: true,
    volume: "۳۰ میلی‌لیتر",
    skinTypes: ["all", "oily", "sensitive"],
    isFeatured: false,
    isBestSeller: false,
    image: "/images/prod-rose-oil.jpg",
    gallery: [
      "/images/prod-rose-oil.jpg",
      "/images/prod-rosewater.jpg",
      "/images/prod-antiaging-cream.jpg",
    ],
    description:
      "سرم گیاهی پادما با فرمولاسیون سبک بر پایه عصاره زعفران، گل رز، نیاسینامید و آلوئه‌ورا به شادابی، درخشش و تعادل رطوبت پوست کمک کرده و بدون ایجاد چربی اضافی جذب می‌شود.",
    benefits: [
      "فرمول بسیار سبک و مناسب حتی برای پوست‌های مختلط و چرب",
      "حاوی عصاره زعفران و گل محمدی",
      "ایجاد حس نرمی و درخشش طبیعی پس از استفاده منظم",
    ],
    ingredients: [
      "آب مقطر گل محمدی",
      "عصاره زعفران ایرانی",
      "ژل خالص آلوئه‌ورا",
      "گلیسیرین گیاهی و پانتنول",
    ],
    howToUse: [
      "روزانه ۲ تا ۳ قطره روی پوست تمیز پیش از کرم مرطوب‌کننده استفاده کنید.",
    ],
    specifications: [
      { label: "حجم", value: "۳۰ میلی‌لیتر" },
      { label: "برند", value: "پادما" },
      { label: "نوع پوست", value: "همه انواع پوست به‌ویژه مختلط و چرب" },
    ],
    reviews: [],
  },
  {
    id: "prod-hair-shampoo",
    slug: "shampoo-giahi-taghviyat-mou",
    name: "شامپو گیاهی تقویت‌کننده مو",
    tagline: "شست‌وشوی ملایم با عصاره رزماری، سدر و بابونه",
    categorySlug: "haircare",
    categoryName: "مراقبت از مو",
    brand: "پادما",
    price: 269000,
    originalPrice: 319000,
    discountPercent: 15,
    rating: 4.7,
    reviewCount: 68,
    inStock: true,
    volume: "۲۵۰ میلی‌لیتر",
    skinTypes: ["all", "oily"],
    isFeatured: false,
    isBestSeller: true,
    image: "/images/prod-hair-elixir.jpg",
    gallery: [
      "/images/prod-hair-elixir.jpg",
      "/images/brand-mortar-pestle.jpg",
    ],
    description:
      "شامپو گیاهی تقویت‌کننده مو پادما با الهام از ترکیبات اصیل مراقبت از موی ایرانی شامل عصاره رزماری، برگ سدر و گزنه، ضمن پاک‌سازی ملایم پوست سر به خوش‌حالتی و طراوت تارهای مو کمک می‌کند.",
    benefits: [
      "حاوی عصاره طبیعی رزماری، سدر و گزنه",
      "شوینده ملایم فاقد سولفات‌های خشن",
      "مناسب برای استفاده منظم و پوست سر حساس",
    ],
    ingredients: [
      "عصاره برگ رزماری و سدر",
      "عصاره گیاه گزنه و بابونه",
      "سورفکتانت‌های ملایم با پایه نارگیل",
      "پروتئین هیدرولیزشده گندم",
    ],
    howToUse: [
      "مقدار مناسبی روی موی خیس بزنید، ۲ دقیقه به آرامی پوست سر را ماساژ دهید و سپس کاملاً آبکشی نمایید.",
    ],
    specifications: [
      { label: "حجم", value: "۲۵۰ میلی‌لیتر" },
      { label: "نوع مو", value: "انواع مو، به‌ویژه موهای ضعیف و نازک" },
      { label: "سولفات", value: "فاقد SLS و SLES" },
    ],
    reviews: [],
  },
  {
    id: "prod-argan",
    slug: "roghan-argan-tabii",
    name: "روغن آرگان طبیعی",
    tagline: "تغذیه‌کننده خالص مو، ناخن و پوست خشک",
    categorySlug: "oils-extracts",
    categoryName: "روغن‌ها و عصاره‌های گیاهی",
    brand: "طبیعت سبز",
    price: 349000,
    rating: 4.8,
    reviewCount: 91,
    inStock: true,
    volume: "۵۰ میلی‌لیتر",
    skinTypes: ["dry", "all"],
    isFeatured: false,
    isBestSeller: true,
    image: "/images/prod-hair-elixir.jpg",
    gallery: [
      "/images/prod-hair-elixir.jpg",
      "/images/prod-rose-oil.jpg",
    ],
    description:
      "روغن آرگان خالص پرس سرد طبیعت سبز، انتخابی ایده‌آل برای کاهش وز مو، درخشش ساقه موهای خشک و تغذیه کوتیکول ناخن و پوست‌های خشک است.",
    benefits: [
      "۱۰۰٪ خالص و بدون ترکیب با روغن‌های سیلیکونی",
      "کمک به نرمی و درخشش ساقه موهای خشک و رنگ‌شده",
      "جذب سریع بدون ایجاد سنگینی",
    ],
    ingredients: ["روغن خالص هسته آرگان پرس سرد (Argania spinosa)"],
    howToUse: [
      "پس از حمام، ۲ تا ۳ قطره روی ساقه موی نم‌دار بمالید و از برخورد مستقیم با ریشه مو خودداری کنید.",
    ],
    specifications: [
      { label: "حجم", value: "۵۰ میلی‌لیتر" },
      { label: "روش استخراج", value: "پرس سرد" },
      { label: "کاربرد", value: "مو، پوست خشک و ناخن" },
    ],
    reviews: [],
  },
  {
    id: "prod-herbal-extract",
    slug: "osareh-giahi-arambakhsh",
    name: "عصاره گیاهی آرام‌بخش",
    tagline: "قطره خوراکی و معطر بادرنجبویه و سنبل‌الطیب",
    categorySlug: "herbal-medicine",
    categoryName: "داروهای گیاهی",
    brand: "گل‌بهار",
    price: 245000,
    rating: 4.7,
    reviewCount: 41,
    inStock: true,
    volume: "۳۰ میلی‌لیتر",
    skinTypes: ["all"],
    isFeatured: false,
    isBestSeller: true,
    isHerbalHealth: true,
    image: "/images/prod-supplement.jpg",
    gallery: [
      "/images/prod-supplement.jpg",
      "/images/prod-herbal-tea.jpg",
    ],
    description:
      "عصاره گیاهی گل‌بهار ترکیبی سنتی از گیاهان معطر بادرنجبویه، گل‌ساعتی و اسطوخودوس است که به صورت قطره‌چکان در شیشه تیره عرضه می‌شود.",
    benefits: [
      "فرمولاسیون غلیظ و طبیعی بدون الکل",
      "مصرف آسان همراه با آب یا دمنوش ولرم",
      "شفافیت کامل در ترکیبات گیاهی",
    ],
    ingredients: [
      "عصاره آبی-گلیسیرینی بادرنجبویه",
      "عصاره گل‌ساعتی",
      "عصاره گل اسطوخودوس",
    ],
    howToUse: [
      "۱۵ تا ۲۰ قطره در نصف لیوان آب ولرم حل کرده و عصر یا پیش از استراحت میل نمایید.",
      "در صورت مصرف داروهای آرام‌بخش یا در دوران بارداری، حتماً با پزشک مشورت کنید.",
    ],
    traditionalUses: [
      "در طب سنتی ایرانی، بادرنجبویه و اسطوخودوس برای ایجاد حس آرامش و کاهش تنش‌های روزمره به کار رفته‌اند.",
    ],
    scientificNotes: [
      "این فرآورده یک عصاره گیاهی سنتی است و جایگزین مشاوره یا درمان پزشکی برای اختلالات اضطرابی یا بی‌خوابی مزمن نیست.",
    ],
    specifications: [
      { label: "حجم", value: "۳۰ میلی‌لیتر" },
      { label: "برند", value: "گل‌بهار" },
      { label: "الکل", value: "فاقد الکل" },
    ],
    reviews: [],
  },
  {
    id: "prod-herbal-face-cream",
    slug: "kerem-giahi-sourat-padma",
    name: "کرم گیاهی صورت",
    tagline: "مراقبت متعادل‌کننده روزانه با عصاره همیشه بهار و گلاب",
    categorySlug: "skincare",
    categoryName: "زیبایی و مراقبت پوست",
    brand: "پادما",
    price: 279000,
    rating: 4.7,
    reviewCount: 62,
    inStock: false,
    volume: "۵۰ میلی‌لیتر",
    skinTypes: ["oily", "sensitive", "all"],
    isFeatured: false,
    isBestSeller: false,
    image: "/images/prod-cream-jar.jpg",
    gallery: [
      "/images/prod-cream-jar.jpg",
      "/images/prod-antiaging-cream.jpg",
    ],
    description:
      "کرم گیاهی روزانه صورت پادما با عصاره کالاندولا (همیشه‌بهار)، گلاب و روغن هسته انگور، پوست‌های حساس و مختلط را بدون ایجاد برق اضافی تسکین و تغذیه می‌کند.",
    benefits: [
      "تسکین‌دهنده ملایم با عصاره همیشه‌بهار",
      "مناسب زیرآرایش با جذب سریع و نمای مات طبیعی",
      "فاقد عطرهای مصنوعی تحریک‌کننده",
    ],
    ingredients: [
      "عصاره گل همیشه‌بهار (Calendula)",
      "روغن هسته انگور پرس سرد",
      "گلاب خالص و ژل آلوئه‌ورا",
    ],
    howToUse: [
      "صبح‌ها روی پوست تمیز صورت و گردن استفاده شود.",
    ],
    specifications: [
      { label: "حجم", value: "۵۰ میلی‌لیتر" },
      { label: "نوع پوست", value: "مختلط، چرب و حساس" },
      { label: "وضعیت موجودی", value: "به‌زودی شارژ می‌شود" },
    ],
    reviews: [],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCat = PRODUCTS.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug
  );
  const others = PRODUCTS.filter(
    (p) => p.id !== product.id && p.categorySlug !== product.categorySlug
  );
  return [...sameCat, ...others].slice(0, limit);
}
