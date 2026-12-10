"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  ShoppingCart,
  User,
  ChevronDown,
  Menu,
  X,
  Leaf,
} from "lucide-react";
import { PadmaLogo } from "@/components/brand/PadmaLogo";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { formatToman, toPersianDigits } from "@/lib/persian";

const NAV_LINKS = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات", hasDropdown: true },
  { href: "/blog", label: "وبلاگ" },
  { href: "/about", label: "درباره پادما" },
  { href: "/contact", label: "تماس با ما" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, hydrated } = useStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const liveResults =
    searchQuery.trim().length >= 2
      ? PRODUCTS.filter(
          (p) =>
            p.name.includes(searchQuery.trim()) ||
            p.categoryName.includes(searchQuery.trim()) ||
            p.tagline.includes(searchQuery.trim())
        ).slice(0, 5)
      : [];

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setCatOpen(false);
    setSearchFocused(false);
  }, [pathname]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchFocused(false);
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  }

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="padma-forest-surface relative overflow-x-clip text-[#FBF7EE] shadow-md">
        {/* Subtle decorative botanical silhouette backdrop */}
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 40%, #C7A055 0, transparent 28%), radial-gradient(circle at 75% 70%, #8BB57A 0, transparent 35%)",
          }}
        />

        <div className="relative mx-auto flex h-[74px] max-w-[1320px] items-center justify-between gap-3 px-4 lg:h-[82px] lg:px-6">
          {/* Right side (RTL start): Curved cream logo wing */}
          <div className="relative z-20 flex shrink-0 items-center self-stretch">
            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="باز کردن منوی ناوبری"
              className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FBF7EE]/20 bg-[#FBF7EE]/10 text-[#FBF7EE] transition hover:bg-[#FBF7EE]/20 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Signature curved parchment wing cradling the Padma logo */}
            <Link
              href="/"
              aria-label="صفحه اصلی پادما"
              className="group relative flex h-full items-center pl-6 pr-3 sm:pl-9 sm:pr-4"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 right-0 bottom-[-6px] left-0 rounded-b-[26px] bg-[#F7F1E3] shadow-[0_6px_18px_rgba(33,58,31,0.16)] lg:-right-[50vw] lg:bottom-[-12px] lg:rounded-b-none lg:rounded-bl-[56px]"
              />
              <span className="relative z-10 pt-0.5 transition-transform duration-200 group-hover:scale-[1.02] lg:pt-1">
                <PadmaLogo variant="light-bg" size="md" />
              </span>
            </Link>
          </div>

          {/* Center-Right: Main Navigation (Desktop) */}
          <nav aria-label="منوی اصلی" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setCatOpen(true)}
                    onMouseLeave={() => setCatOpen(false)}
                  >
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-[14px] font-medium transition ${
                        active
                          ? "bg-[#8E1F40] text-[#FBF7EE] shadow-sm"
                          : "text-[#EEF2E6] hover:bg-[#FBF7EE]/10 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          catOpen ? "rotate-180" : ""
                        }`}
                      />
                    </Link>

                    {/* Categories mega dropdown */}
                    {catOpen && (
                      <div className="absolute right-0 top-full pt-2.5 w-[330px]">
                        <div className="rounded-2xl border border-[#DFD2B8] bg-[#FBF7EE] p-3 text-[#243B23] shadow-2xl">
                          <div className="mb-2 flex items-center justify-between border-b border-[#EAE0CB] pb-2 px-2">
                            <span className="text-xs font-bold text-[#2D4C2B]">
                              دسته‌بندی محصولات پادما
                            </span>
                            <Link
                              href="/products"
                              className="text-xs font-semibold text-[#8E1F40] hover:underline"
                            >
                              مشاهده همه
                            </Link>
                          </div>
                          <ul className="space-y-1">
                            {CATEGORIES.map((cat) => (
                              <li key={cat.id}>
                                <Link
                                  href={`/products?category=${cat.slug}`}
                                  className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-[#F2E9D6]"
                                >
                                  <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-[#E4D8C1] bg-[#F3EBD8]">
                                    <Image
                                      src={cat.image}
                                      alt={cat.name}
                                      fill
                                      sizes="36px"
                                      className="object-cover"
                                    />
                                  </div>
                                  <div className="min-w-0">
                                    <p className="truncate text-[13px] font-semibold text-[#243B23]">
                                      {cat.name}
                                    </p>
                                    <p className="truncate text-[11px] text-[#6B7866]">
                                      {cat.tagline}
                                    </p>
                                  </div>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-2 text-[14px] font-medium transition ${
                    active
                      ? "bg-[#8E1F40] text-[#FBF7EE] shadow-sm"
                      : "text-[#EEF2E6] hover:bg-[#FBF7EE]/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Center-Left: Search Pill */}
          <div ref={searchRef} className="relative hidden flex-1 max-w-[290px] md:block lg:max-w-[320px]">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجو در محصولات..."
                aria-label="جستجو در محصولات"
                className="w-full rounded-full border border-[#E2D6BE] bg-[#F8F3E7] py-2 pr-4 pl-10 text-[13px] text-[#243B23] placeholder:text-[#7D8777] outline-none transition focus:border-[#C7A055] focus:ring-2 focus:ring-[#C7A055]/30"
              />
              <button
                type="submit"
                aria-label="اجرای جستجو"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4E6B47] hover:text-[#2D4C2B]"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>

            {/* Instant Search Results Popover */}
            {searchFocused && searchQuery.trim().length >= 2 && (
              <div className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-[#DFD2B8] bg-[#FBF7EE] text-[#243B23] shadow-2xl">
                {liveResults.length > 0 ? (
                  <ul className="divide-y divide-[#EDE4D2]">
                    {liveResults.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => setSearchFocused(false)}
                          className="flex items-center gap-3 p-2.5 transition hover:bg-[#F3EBD8]"
                        >
                          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-[#F3EBD8]">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="40px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-bold text-[#243B23]">
                              {item.name}
                            </p>
                            <p className="text-[11px] font-semibold text-[#8E1F40]">
                              {formatToman(item.price)}
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="p-4 text-center text-xs text-[#6B7866]">
                    محصولی با این عنوان یافت نشد.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Left side (RTL end): Cart & Account */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href="/cart"
              aria-label="سبد خرید"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FBF7EE]/15 bg-[#FBF7EE]/10 text-[#FBF7EE] transition hover:bg-[#FBF7EE]/20"
            >
              <ShoppingCart className="h-[19px] w-[19px]" />
              {hydrated && cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#A12349] px-1 text-[11px] font-bold text-white shadow">
                  {toPersianDigits(cartCount)}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              className="inline-flex items-center gap-2 rounded-full border border-[#FBF7EE]/20 bg-[#FBF7EE]/10 px-3 py-2 text-[13px] font-medium text-[#FBF7EE] transition hover:bg-[#FBF7EE]/20"
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">حساب کاربری</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-[#1B2F1A]/60 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative mr-0 flex h-full w-[85%] max-w-[340px] flex-col bg-[#FBF7EE] text-[#243B23] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5DAC4] bg-[#F4ECD9] px-4 py-4">
              <PadmaLogo variant="light-bg" size="sm" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="بستن منو"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DFD2B8] bg-[#FBF7EE] text-[#2D4C2B]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-5">
              {/* Mobile search */}
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجو در محصولات پادما..."
                  className="w-full rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] py-2.5 pr-3.5 pl-10 text-sm text-[#243B23] outline-none focus:border-[#2D4C2B]"
                />
                <button
                  type="submit"
                  aria-label="جستجو"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#2D4C2B]"
                >
                  <Search className="h-4 w-4" />
                </button>
              </form>

              {/* Main Links */}
              <nav className="space-y-1">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                      isActive(item.href)
                        ? "bg-[#2D4C2B] text-[#FBF7EE]"
                        : "text-[#243B23] hover:bg-[#EFE6D2]"
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>

              {/* Categories */}
              <div className="border-t border-[#E6DAC4] pt-4">
                <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-[#657260]">
                  <Leaf className="h-3.5 w-3.5 text-[#2D4C2B]" />
                  <span>دسته‌بندی‌های محصولات</span>
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/products?category=${cat.slug}`}
                      className="rounded-xl border border-[#EAE0CB] bg-[#F6EFE0] px-3 py-2 text-xs font-medium text-[#243B23] hover:border-[#2D4C2B]"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#E5DAC4] bg-[#F4ECD9] p-4 flex items-center gap-2">
              <Link
                href="/account"
                className="flex-1 rounded-xl bg-[#2D4C2B] py-2.5 text-center text-xs font-semibold text-[#FBF7EE]"
              >
                حساب کاربری
              </Link>
              <Link
                href="/cart"
                className="flex-1 rounded-xl bg-[#8E1F40] py-2.5 text-center text-xs font-semibold text-[#FBF7EE]"
              >
                سبد خرید ({toPersianDigits(cartCount)})
              </Link>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
