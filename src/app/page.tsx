import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ShieldCheck,
  Leaf,
  Headphones,
  Truck,
  Quote,
} from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { BestSellersCarousel } from "@/components/home/BestSellersCarousel";
import { BirthdayModal } from "@/components/home/BirthdayModal";
import { ProductCard } from "@/components/shop/ProductCard";
import { NewsletterStrip } from "@/components/layout/NewsletterStrip";
import {
  FloralCornerOrnament,
  ScallopedCategoryFrame,
  SectionRosette,
} from "@/components/brand/Ornaments";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { BLOG_POSTS } from "@/data/blog";

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "تضمین کیفیت",
    subtitle: "و اصالت کالا",
  },
  {
    icon: Leaf,
    title: "ترکیبات کاملاً طبیعی",
    subtitle: "و گیاهی",
  },
  {
    icon: Headphones,
    title: "مشاوره تخصصی",
    subtitle: "و پشتیبانی واقعی",
  },
  {
    icon: Truck,
    title: "ارسال سریع",
    subtitle: "به سراسر کشور",
  },
];

const SAMPLE_FEEDBACK = [
  {
    name: "الهام ت. (بازخورد نمونه)",
    topic: "گلاب طبیعی و کرم مرطوب‌کننده",
    text: "بسته‌بندی شیشه‌ای و رایحه ملایم و اصیل گلاب پادما حس کاملاً متفاوتی نسبت به محصولات بازاری دارد. روتین روزانه پوستم را بسیار ساده‌تر و دلپذیرتر کرده است.",
  },
  {
    name: "رضا م. (بازخورد نمونه)",
    topic: "دمنوش آرامش‌بخش گیاهی",
    text: "اینکه در صفحه محصولات گیاهی، کاربرد سنتی از نکات علمی به‌روشنی جدا شده نشان‌دهنده صداقت و احترام برند به آگاهی مخاطب است.",
  },
  {
    name: "شیما ح. (بازخورد نمونه)",
    topic: "روغن صورت گل سرخ و صابون گیاهی",
    text: "پوست حساسی دارم و پس از استفاده از صابون دست‌ساز گل سرخ و چند قطره روغن گل سرخ، هیچ خشکی یا التهابی احساس نکردم.",
  },
];

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 7);
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Temporary Birthday Gift Modal for Nevaya */}
      <BirthdayModal />

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Product Categories Strip (Scalloped Persian Frames) */}
      <section
        aria-label="دسته‌بندی محصولات"
        className="padma-parchment-band relative overflow-hidden py-9 lg:py-11"
      >
        <FloralCornerOrnament
          variant="soft-parchment"
          flipX
          className="pointer-events-none absolute -right-10 top-1/2 hidden h-36 w-36 -translate-y-1/2 opacity-65 xl:block"
        />
        <FloralCornerOrnament
          variant="soft-parchment"
          className="pointer-events-none absolute -left-10 top-1/2 hidden h-36 w-36 -translate-y-1/2 opacity-65 xl:block"
        />

        <div className="relative z-10 mx-auto max-w-[1260px] px-4 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
            {CATEGORIES.map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${category.slug}`}
                className="group flex flex-col items-center text-center"
              >
                <ScallopedCategoryFrame className="h-[116px] w-[116px] sm:h-[126px] sm:w-[126px]">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="128px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </ScallopedCategoryFrame>
                <span className="mt-3 text-[13px] font-bold text-[#243B23] transition group-hover:text-[#8E1F40]">
                  {category.shortName}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Products («محصولات ویژه پادما») */}
      <section className="mx-auto w-full max-w-[1260px] px-4 py-12 lg:px-8">
        <div className="mb-7 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <SectionRosette className="h-6 w-6" />
            <h2 className="text-xl font-extrabold text-[#243B23] sm:text-2xl">
              محصولات ویژه <span className="text-[#8E1F40]">پادما</span>
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2D4C2B] transition hover:text-[#8E1F40] sm:text-sm"
          >
            <span>مشاهده همه محصولات</span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} variant="featured" />
          ))}
        </div>
      </section>

      {/* 4. Split Brand Intro + Seasonal Promo Banner */}
      <section className="mx-auto w-full max-w-[1260px] px-4 pb-12 lg:px-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Right Card (RTL start): Brand Introduction */}
          <div className="padma-card relative overflow-hidden rounded-[26px] lg:col-span-7">
            <div className="grid h-full grid-cols-1 items-center sm:grid-cols-12">
              <div className="relative z-10 p-6 sm:col-span-7 sm:p-8">
                <span className="inline-block rounded-full bg-[#E6EAD8] px-3 py-1 text-[11px] font-bold text-[#2D4C2B]">
                  فلسفه برند پادما
                </span>
                <h2 className="mt-3 text-xl font-extrabold leading-snug text-[#243B23] sm:text-2xl">
                  پادما؛ همراه سلامتی و زیبایی شما
                </h2>
                <p className="mt-3 text-[13.5px] leading-7 text-[#4D5C4A]">
                  پادما با تکیه بر دانش طب سنتی ایران و بهره‌گیری از بهترین مواد طبیعی و
                  فرآوری استاندارد، محصولاتی مؤثر، خالص و شفاف برای مراقبت روزانه زیبایی و
                  سلامتی شما ارائه می‌دهد.
                </p>
                <Link
                  href="/about"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#8E1F40] px-5 py-2.5 text-xs font-bold text-[#FBF7EE] shadow-sm transition hover:bg-[#711632]"
                >
                  <span>بیشتر بدانید</span>
                  <ArrowLeft className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Arched Botanical Mortar & Pestle Photo */}
              <div className="relative h-56 sm:col-span-5 sm:h-full min-h-[240px]">
                <div className="relative h-full w-full overflow-hidden sm:rounded-r-[110px] border-t sm:border-t-0 sm:border-r border-[#DFD2B8]">
                  <Image
                    src="/images/brand-mortar-pestle.jpg"
                    alt="هاون سنگی و گیاهان دارویی تازه پادما"
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Left Card (RTL end): Deep Emerald Spring Promo Banner */}
          <div className="relative overflow-hidden rounded-[26px] bg-[#284426] text-[#FBF7EE] shadow-lg lg:col-span-5 min-h-[260px] flex items-center">
            <Image
              src="/images/promo-spring-flowers.jpg"
              alt="تخفیف ویژه بهاری محصولات منتخب پادما"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-left opacity-85"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(270deg, rgba(35,62,33,0.95) 0%, rgba(35,62,33,0.85) 50%, rgba(35,62,33,0.25) 100%)",
              }}
            />
            <FloralCornerOrnament
              variant="gold-dark"
              flipX
              className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 opacity-75"
            />

            <div className="relative z-10 p-7 sm:p-8 max-w-[300px]">
              <span className="inline-block rounded-full border border-[#D4B168]/45 bg-[#1E351D]/70 px-3 py-1 text-[11px] font-bold text-[#F3E2B4]">
                پیشنهاد فصلی
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-[#F5E7C3]">
                تخفیف ویژه بهاری
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#E2EBDA]">
                تا ۳۰٪ تخفیف در محصولات منتخب مراقبت پوست و دمنوش‌های گیاهی
              </p>
              <Link
                href="/products?discounted=true"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F6EFE0] px-5 py-2.5 text-xs font-extrabold text-[#243B23] shadow-md transition hover:bg-white"
              >
                <span>خرید اکنون</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Best Sellers Carousel («پرفروش‌ترین محصولات») */}
      <section className="mx-auto w-full max-w-[1260px] px-4 pb-12 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <SectionRosette className="h-6 w-6" />
            <h2 className="text-xl font-extrabold text-[#243B23] sm:text-2xl">
              پرفروش‌ترین محصولات
            </h2>
          </div>
          <Link
            href="/products?sort=bestseller"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2D4C2B] transition hover:text-[#8E1F40] sm:text-sm"
          >
            <span>مشاهده همه</span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        <BestSellersCarousel products={bestSellers} />
      </section>

      {/* 6. Why Choose Padma Trust Ribbon */}
      <section
        aria-label="چرا پادما؟"
        className="border-y border-[#D9D7C2] bg-[#E8E9D8]/85 py-6"
      >
        <div className="mx-auto max-w-[1240px] px-4 lg:px-8">
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:divide-x md:divide-x-reverse md:divide-[#C9CCB6]">
            {TRUST_ITEMS.map(({ icon: Icon, title, subtitle }) => (
              <div
                key={title}
                className="flex items-center justify-center gap-3 px-2 py-1 text-right"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FBF7EE] text-[#2D4C2B] shadow-sm border border-[#D7D4BE]">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="leading-snug">
                  <p className="text-[13px] font-extrabold text-[#243B23]">{title}</p>
                  <p className="text-xs font-medium text-[#53624F]">{subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Educational Content («دانشنامه پادما») */}
      <section className="mx-auto w-full max-w-[1260px] px-4 py-12 lg:px-8">
        <div className="mb-7 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <SectionRosette className="h-6 w-6" />
            <h2 className="text-xl font-extrabold text-[#243B23] sm:text-2xl">
              دانشنامه <span className="text-[#8E1F40]">پادما</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2D4C2B] transition hover:text-[#8E1F40] sm:text-sm"
          >
            <span>مشاهده همه مقالات</span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {latestPosts.map((post) => (
            <article
              key={post.id}
              className="padma-card group overflow-hidden rounded-2xl"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="flex h-full flex-col sm:flex-row md:flex-col lg:flex-row"
              >
                <div className="relative h-44 w-full shrink-0 overflow-hidden bg-[#F3EBD8] sm:h-auto sm:w-40 md:h-44 md:w-full lg:h-auto lg:w-44">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 240px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="text-[15px] font-extrabold leading-snug text-[#243B23] transition group-hover:text-[#8E1F40]">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-6 text-[#5F6C5B]">
                      {post.subtitle}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#2D4C2B] group-hover:text-[#8E1F40]">
                    <span>مطالعه بیشتر</span>
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* 8. Community Voices (clearly labeled demo samples) */}
      <section className="mx-auto w-full max-w-[1260px] px-4 pb-12 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <SectionRosette className="h-6 w-6" />
            <h2 className="text-xl font-extrabold text-[#243B23] sm:text-2xl">
              تجربه همراهان پادما
            </h2>
          </div>
          <span className="rounded-full border border-[#DFD2B8] bg-[#FBF7EE] px-3 py-1 text-[11px] font-medium text-[#6B7767]">
            دیدگاه‌های نمونه نمایشی
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {SAMPLE_FEEDBACK.map((item) => (
            <blockquote
              key={item.name}
              className="padma-card flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <Quote className="mb-3 h-5 w-5 text-[#C7A055]" />
                <p className="text-[13px] leading-7 text-[#41503E]">{item.text}</p>
              </div>
              <footer className="mt-4 flex items-center justify-between border-t border-[#ECE2CE] pt-3 text-xs">
                <span className="font-bold text-[#243B23]">{item.name}</span>
                <span className="text-[11px] text-[#6E7A69]">{item.topic}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 9. Newsletter Subscription Strip */}
      <NewsletterStrip />
    </div>
  );
}
