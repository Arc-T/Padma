export interface Category {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "skincare",
    slug: "skincare",
    name: "زیبایی و مراقبت پوست",
    shortName: "زیبایی و مراقبت پوست",
    tagline: "طبیعی بدرخشید، سالم بمانید",
    description:
      "کرم‌ها، گلاب‌ها، سرم‌ها و شوینده‌های گیاهی فرموله‌شده با عصاره‌های خالص برای تغذیه و لطافت پوست.",
    image: "/images/prod-cream-jar.jpg",
  },
  {
    id: "haircare",
    slug: "haircare",
    name: "مراقبت از مو",
    shortName: "مراقبت از مو",
    tagline: "تقویت ریشه و درخشش طبیعی موها",
    description:
      "شامپوها و اکسیرهای گیاهی بر پایه رزماری، آرگان و عصاره‌های سنتی برای مراقبت ملایم از مو و پوست سر.",
    image: "/images/prod-hair-elixir.jpg",
  },
  {
    id: "herbal-medicine",
    slug: "herbal-medicine",
    name: "داروهای گیاهی",
    shortName: "داروهای گیاهی",
    tagline: "دانش کهن گیاه‌درمانی در کنار استاندارد امروز",
    description:
      "فرآورده‌ها، مکمل‌ها و ترکیبات سنتی گیاهی با شفافیت کامل در ترکیبات و تفکیک کاربرد سنتی از شواهد علمی.",
    image: "/images/prod-supplement.jpg",
  },
  {
    id: "oils-extracts",
    slug: "oils-extracts",
    name: "روغن‌ها و عصاره‌های گیاهی",
    shortName: "روغن‌ها و عصاره‌های گیاهی",
    tagline: "عصاره ناب طبیعت با روش پرس سرد و تقطیر سنتی",
    description:
      "روغن‌های گیاهی بکر، گلاب دوآتشه و عصاره‌های معطر برگرفته از گیاهان بومی ایران.",
    image: "/images/prod-rose-oil.jpg",
  },
  {
    id: "wellness",
    slug: "wellness",
    name: "سلامت و تندرستی",
    shortName: "سلامت و تندرستی",
    tagline: "آرامش روزانه و تعادل در سبک زندگی",
    description:
      "دمنوش‌های آرامش‌بخش، نوشیدنی‌های گیاهی و ترکیبات طبیعی همراه لحظه‌های استراحت و تندرستی شما.",
    image: "/images/prod-herbal-tea.jpg",
  },
  {
    id: "natural-care",
    slug: "natural-care",
    name: "محصولات طبیعی و مراقبتی",
    shortName: "محصولات طبیعی",
    tagline: "مراقبت روزانه بدون افزودنی‌های شیمیایی خشن",
    description:
      "صابون‌های دست‌ساز گیاهی و محصولات مراقبت شخصی تهیه‌شده با روغن‌های گیاهی و گلبرگ‌های طبیعی.",
    image: "/images/prod-rose-soap.jpg",
  },
];

export function getCategoryBySlug(slug?: string): Category | undefined {
  if (!slug) return undefined;
  return CATEGORIES.find((c) => c.slug === slug);
}
