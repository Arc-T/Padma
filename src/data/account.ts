export interface DemoOrder {
  id: string;
  date: string;
  status: "delivered" | "processing" | "cancelled";
  statusLabel: string;
  total: number;
  thumbnail: string;
  itemsSummary: string;
  shippingAddress: string;
}

export interface DemoAddress {
  id: string;
  title: string;
  recipient: string;
  phone: string;
  city: string;
  fullAddress: string;
  postalCode: string;
  isDefault?: boolean;
}

export interface DemoUserProfile {
  name: string;
  email: string;
  phone: string;
  loyaltyPoints: number;
  avatar: string;
}

export const INITIAL_USER_PROFILE: DemoUserProfile = {
  name: "مریم احمدی",
  email: "maryam.ahmadi@gmail.com",
  phone: "۰۹۱۲ ۱۲۳ ۴۵۶۷",
  loyaltyPoints: 250,
  avatar: "/images/hero-woman.jpg",
};

export const INITIAL_ORDERS: DemoOrder[] = [
  {
    id: "#۱۰۰۲۴۸",
    date: "۱۴۰۴/۰۹/۲۰",
    status: "delivered",
    statusLabel: "تحویل شده",
    total: 1299000,
    thumbnail: "/images/prod-antiaging-cream.jpg",
    itemsSummary: "کرم ضد چروک طبیعی + گلاب طبیعی و ارگانیک پادما + صابون گیاهی گل سرخ",
    shippingAddress: "تهران، خیابان ولیعصر، پلاک ۱۲۳، واحد ۴",
  },
  {
    id: "#۱۰۰۲۴۷",
    date: "۱۴۰۴/۰۹/۱۵",
    status: "processing",
    statusLabel: "در حال پردازش",
    total: 999000,
    thumbnail: "/images/prod-rose-oil.jpg",
    itemsSummary: "روغن صورت گل سرخ + سرم جوانساز گیاهی + دمنوش آرامش‌بخش گیاهی",
    shippingAddress: "تهران، خیابان ولیعصر، پلاک ۱۲۳، واحد ۴",
  },
];

export const INITIAL_ADDRESSES: DemoAddress[] = [
  {
    id: "addr-1",
    title: "آدرس پیش‌فرض",
    recipient: "مریم احمدی",
    phone: "۰۹۱۲ ۱۲۳ ۴۵۶۷",
    city: "تهران",
    fullAddress: "تهران، خیابان ولیعصر، پلاک ۱۲۳، واحد ۴",
    postalCode: "۱۴۱۵۵-۶۳۱۱",
    isDefault: true,
  },
];

export const DEMO_DISCOUNT_CODES = [
  {
    code: "PADMA10",
    title: "۱۰٪ تخفیف خوش‌آمدگویی پادما",
    percent: 10,
    minOrder: 200000,
    expiry: "۱۴۰۴/۱۲/۲۹",
  },
  {
    code: "BAHAR20",
    title: "۲۰٪ تخفیف جشنواره بهاری",
    percent: 20,
    minOrder: 500000,
    expiry: "۱۴۰۴/۱۲/۲۹",
  },
] as const;
