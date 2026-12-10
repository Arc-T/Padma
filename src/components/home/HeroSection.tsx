"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { PadmaLogo } from "@/components/brand/PadmaLogo";
import { FloralCornerOrnament } from "@/components/brand/Ornaments";

const HERO_SLIDES = [
  {
    id: "main",
    titleTop: "زیبایی طبیعی،",
    titleBottomGreen: "سلامتی ",
    titleBottomBurgundy: "ماندگار",
    subtitle: "با محصولات طبیعی پادما، به زیبایی و سلامتی خود اهمیت دهید.",
    image: "/images/hero-woman.jpg",
    imageAlt: "زیبایی طبیعی با محصولات گیاهی پادما",
    primaryHref: "/products",
    primaryLabel: "مشاهده محصولات",
    secondaryHref: "/about",
    secondaryLabel: "درباره پادما",
  },
  {
    id: "rosewater",
    titleTop: "طراوت گل محمدی،",
    titleBottomGreen: "خلوص ",
    titleBottomBurgundy: "طبیعت ایران",
    subtitle: "گلاب ارگانیک، روغن‌های پرس سرد و عصاره‌های اصیل بدون افزودنی شیمیایی.",
    image: "/images/prod-rosewater.jpg",
    imageAlt: "گلاب طبیعی و ارگانیک پادما",
    primaryHref: "/products/golab-tabii-organic-padma",
    primaryLabel: "مشاهده گلاب پادما",
    secondaryHref: "/products?category=oils-extracts",
    secondaryLabel: "روغن‌ها و عصاره‌ها",
  },
  {
    id: "herbal",
    titleTop: "دانش کهن گیاهی،",
    titleBottomGreen: "آرامش ",
    titleBottomBurgundy: "روزانه شما",
    subtitle: "دمنوش‌های معطر و فرآورده‌های گیاهی با شفافیت کامل ترکیبات.",
    image: "/images/brand-mortar-pestle.jpg",
    imageAlt: "گیاهان دارویی و دمنوش‌های طبیعی پادما",
    primaryHref: "/products?category=herbal-medicine",
    primaryLabel: "محصولات گیاهی",
    secondaryHref: "/blog",
    secondaryLabel: "دانشنامه پادما",
  },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="معرفی پادما"
      className="relative overflow-hidden border-b border-[#E3D7BF] bg-[#F5EEDB]"
    >
      {/* Background photographic stage */}
      <div className="relative mx-auto max-w-[1440px] min-h-[430px] sm:min-h-[470px] lg:min-h-[520px] flex items-center">
        {/* Left-anchored editorial photo smoothly blended into warm parchment on the right */}
        <div className="absolute inset-0">
          <Image
            key={slide.id}
            src={slide.image}
            alt={slide.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-left transition-opacity duration-700"
          />
          {/* Parchment radial & directional veil so Persian headline is crystal clear on desktop and mobile */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(270deg, rgba(246,240,226,0.97) 0%, rgba(246,240,226,0.93) 38%, rgba(246,240,226,0.68) 58%, rgba(246,240,226,0.08) 82%, transparent 100%)",
            }}
          />
          <div className="absolute inset-0 bg-[#F6F0E2]/55 md:hidden" />
        </div>

        {/* Subtle ornamental botanical corner at bottom-right */}
        <FloralCornerOrnament
          variant="soft-parchment"
          flipX
          className="pointer-events-none absolute -bottom-5 -right-5 h-36 w-36 opacity-55 sm:h-48 sm:w-48"
        />

        {/* Foreground Content Grid */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-start justify-between gap-8 px-5 py-12 lg:flex-row lg:items-center lg:px-8 lg:py-16">
          {/* Right side (RTL start): Ornate Padma Medallion + Headline + CTAs */}
          <div className="flex w-full max-w-[660px] flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
            {/* Iconic Padma Scalloped Medallion */}
            <div className="hidden shrink-0 sm:flex flex-col items-center justify-center">
              <div className="relative rounded-[36px] border border-[#D8C6A0]/80 bg-[#FBF7EE]/75 p-3 shadow-[0_10px_30px_rgba(45,76,43,0.08)] backdrop-blur-[2px]">
                <PadmaLogo variant="medallion-only" size="hero" />
              </div>
            </div>

            {/* Editorial Headline & Buttons */}
            <div className="flex-1 animate-fade-up">
              <h1 className="text-[2rem] font-black leading-[1.3] tracking-tight text-[#2D4C2B] sm:text-[2.65rem] lg:text-[3rem]">
                <span className="block">{slide.titleTop}</span>
                <span className="block mt-1">
                  {slide.titleBottomGreen}
                  <span className="text-[#8E1F40]">{slide.titleBottomBurgundy}</span>
                </span>
              </h1>

              <p className="mt-4 max-w-md text-[15px] leading-7 font-medium text-[#465643] sm:text-base">
                {slide.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={slide.primaryHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#8E1F40] px-6 py-3 text-sm font-bold text-[#FBF7EE] shadow-md transition hover:bg-[#711632] active:scale-[0.98]"
                >
                  <span>{slide.primaryLabel}</span>
                  <ArrowLeft className="h-4 w-4" />
                </Link>

                <Link
                  href={slide.secondaryHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C7B593] bg-[#FBF7EE]/90 px-6 py-3 text-sm font-bold text-[#2D4C2B] shadow-sm transition hover:border-[#2D4C2B] hover:bg-[#FBF7EE]"
                >
                  <span>{slide.secondaryLabel}</span>
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel indicator dots */}
        <div
          className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2"
          role="tablist"
          aria-label="اسلایدهای معرفی پادما"
        >
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`اسلاید ${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all ${
                idx === activeIndex
                  ? "w-7 bg-[#8E1F40]"
                  : "w-2.5 bg-[#2D4C2B]/30 hover:bg-[#2D4C2B]/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
