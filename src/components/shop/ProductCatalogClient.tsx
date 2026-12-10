"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import {
  SlidersHorizontal,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  X,
  Home,
  ChevronLeft,
  ShoppingCart,
  Star,
  Heart,
} from "lucide-react";
import { PRODUCTS, BRANDS, SKIN_TYPE_LABELS, SkinType } from "@/data/products";
import { CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { ProductCard } from "@/components/shop/ProductCard";
import { LotusDivider } from "@/components/brand/Ornaments";
import { formatPercent, formatRating, formatToman, toPersianDigits } from "@/lib/persian";
import { useStore } from "@/context/StoreContext";

type SortKey = "bestseller" | "price-asc" | "price-desc" | "rating" | "discount";

export function ProductCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted, hydrated } = useStore();

  const initialCategory = searchParams.get("category") || "all";
  const initialQuery = searchParams.get("q") || "";
  const initialSort = (searchParams.get("sort") as SortKey) || "bestseller";
  const initialDiscounted = searchParams.get("discounted") === "true";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchTerm, setSearchTerm] = useState<string>(initialQuery);
  const [maxPrice, setMaxPrice] = useState<number>(600000);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedSkinTypes, setSelectedSkinTypes] = useState<SkinType[]>([]);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [discountedOnly, setDiscountedOnly] = useState<boolean>(initialDiscounted);
  const [sortBy, setSortBy] = useState<SortKey>(initialSort);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  const activeCategory = getCategoryBySlug(
    selectedCategory === "all" ? undefined : selectedCategory
  );

  function toggleBrand(brand: string) {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  }

  function toggleSkinType(skin: SkinType) {
    setSelectedSkinTypes((prev) =>
      prev.includes(skin) ? prev.filter((s) => s !== skin) : [...prev, skin]
    );
  }

  function resetFilters() {
    setSelectedCategory("all");
    setSearchTerm("");
    setMaxPrice(600000);
    setSelectedBrands([]);
    setSelectedSkinTypes([]);
    setInStockOnly(false);
    setDiscountedOnly(false);
    setSortBy("bestseller");
    router.replace("/products");
  }

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== "all" && p.categorySlug !== selectedCategory) return false;
      if (q && !p.name.includes(q) && !p.tagline.includes(q) && !p.categoryName.includes(q)) {
        return false;
      }
      if (p.price > maxPrice) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (
        selectedSkinTypes.length > 0 &&
        !selectedSkinTypes.some((s) => p.skinTypes.includes(s))
      ) {
        return false;
      }
      if (inStockOnly && !p.inStock) return false;
      if (discountedOnly && !p.discountPercent) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "discount":
          return (b.discountPercent || 0) - (a.discountPercent || 0);
        case "bestseller":
        default:
          return Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)) || b.reviewCount - a.reviewCount;
      }
    });
  }, [
    selectedCategory,
    searchTerm,
    maxPrice,
    selectedBrands,
    selectedSkinTypes,
    inStockOnly,
    discountedOnly,
    sortBy,
  ]);

  const filterPanel = (
    <div className="space-y-5">
      {/* Search inside catalog */}
      <div>
        <label htmlFor="catalog-search" className="mb-2 block text-xs font-bold text-[#243B23]">
          جستجو در این صفحه
        </label>
        <div className="relative">
          <input
            id="catalog-search"
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="نام محصول یا گیاه..."
            className="w-full rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] py-2 pr-3 pl-9 text-xs text-[#243B23] outline-none focus:border-[#2D4C2B]"
          />
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B7866]" />
        </div>
      </div>

      {/* Category Filter */}
      <div className="border-t border-[#EAE0CB] pt-4">
        <p className="mb-2.5 text-xs font-extrabold text-[#243B23]">دسته‌بندی</p>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition ${
              selectedCategory === "all"
                ? "bg-[#2D4C2B] text-[#FBF7EE]"
                : "text-[#425240] hover:bg-[#F1E8D5]"
            }`}
          >
            <span>همه محصولات</span>
            <span>{toPersianDigits(PRODUCTS.length)}</span>
          </button>
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.categorySlug === cat.slug).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition ${
                  selectedCategory === cat.slug
                    ? "bg-[#2D4C2B] text-[#FBF7EE]"
                    : "text-[#425240] hover:bg-[#F1E8D5]"
                }`}
              >
                <span>{cat.name}</span>
                <span>{toPersianDigits(count)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="border-t border-[#EAE0CB] pt-4">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-extrabold text-[#243B23]">محدوده قیمت</p>
          <span className="text-[11px] font-bold text-[#8E1F40]">
            تا {formatToman(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={80000}
          max={600000}
          step={10000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="حداکثر قیمت"
          className="padma-range w-full"
        />
        <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#6E7A69]">
          <span>۸۰٬۰۰۰ تومان</span>
          <span>۶۰۰٬۰۰۰+ تومان</span>
        </div>
      </div>

      {/* Brand */}
      <div className="border-t border-[#EAE0CB] pt-4">
        <p className="mb-2.5 text-xs font-extrabold text-[#243B23]">برند</p>
        <div className="space-y-2">
          {BRANDS.map((brand) => (
            <label
              key={brand}
              className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#3D4D3B]"
            >
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="h-4 w-4 rounded border-[#CBBBA0] accent-[#2D4C2B]"
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Skin Type */}
      <div className="border-t border-[#EAE0CB] pt-4">
        <p className="mb-2.5 text-xs font-extrabold text-[#243B23]">نوع پوست</p>
        <div className="space-y-2">
          {(Object.keys(SKIN_TYPE_LABELS) as SkinType[]).map((key) => (
            <label
              key={key}
              className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#3D4D3B]"
            >
              <input
                type="checkbox"
                checked={selectedSkinTypes.includes(key)}
                onChange={() => toggleSkinType(key)}
                className="h-4 w-4 rounded border-[#CBBBA0] accent-[#2D4C2B]"
              />
              <span>{SKIN_TYPE_LABELS[key]}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability & Discount */}
      <div className="border-t border-[#EAE0CB] pt-4 space-y-2.5">
        <p className="text-xs font-extrabold text-[#243B23]">موجودی و تخفیف</p>
        <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#3D4D3B]">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="h-4 w-4 rounded border-[#CBBBA0] accent-[#2D4C2B]"
          />
          <span>فقط کالاهای موجود</span>
        </label>
        <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#3D4D3B]">
          <input
            type="checkbox"
            checked={discountedOnly}
            onChange={(e) => setDiscountedOnly(e.target.checked)}
            className="h-4 w-4 rounded border-[#CBBBA0] accent-[#8E1F40]"
          />
          <span>فقط کالاهای تخفیف‌دار</span>
        </label>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2 border-t border-[#EAE0CB] pt-4">
        <button
          type="button"
          onClick={() => setMobileFiltersOpen(false)}
          className="w-full rounded-xl bg-[#2D4C2B] py-2.5 text-xs font-bold text-[#FBF7EE] shadow-sm transition hover:bg-[#213A1F]"
        >
          اعمال فیلترها ({toPersianDigits(filteredProducts.length)} محصول)
        </button>
        <button
          type="button"
          onClick={resetFilters}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#DFD2B8] bg-[#F6EFE0] py-2 text-xs font-semibold text-[#53624F] transition hover:border-[#8E1F40] hover:text-[#8E1F40]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>پاک کردن همه فیلترها</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="pb-10">
      {/* Category Hero Banner matching Image 5 */}
      <section className="relative overflow-hidden border-b border-[#E3D7BF] bg-[#F5EEDB]">
        <div className="relative mx-auto flex min-h-[210px] max-w-[1440px] items-center justify-center sm:min-h-[250px]">
          <Image
            src="/images/hero-woman.jpg"
            alt="محصولات طبیعی پادما"
            fill
            priority
            sizes="100vw"
            className="object-cover object-left opacity-70"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(246,240,226,0.22) 0%, rgba(246,240,226,0.92) 32%, rgba(246,240,226,0.94) 68%, rgba(246,240,226,0.85) 100%)",
            }}
          />

          {/* Right-side skincare product visual accent (desktop) */}
          <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 lg:flex items-end gap-3 opacity-95">
            <div className="relative h-36 w-28 overflow-hidden rounded-2xl border-2 border-[#FBF7EE] shadow-lg">
              <Image
                src="/images/prod-cream-jar.jpg"
                alt=""
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>
            <div className="relative h-28 w-24 overflow-hidden rounded-2xl border-2 border-[#FBF7EE] shadow-md">
              <Image
                src="/images/prod-rosewater.jpg"
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="relative z-10 mx-auto max-w-xl px-5 py-10 text-center">
            <h1 className="text-2xl font-black text-[#2D4C2B] sm:text-4xl">
              {activeCategory ? activeCategory.name : "فروشگاه محصولات طبیعی پادما"}
            </h1>
            <p className="mt-2 text-sm font-medium text-[#4A5B47] sm:text-base">
              {activeCategory ? activeCategory.tagline : "طبیعی بدرخشید، سالم بمانید"}
            </p>
            <div className="mt-3 flex justify-center">
              <LotusDivider className="h-6 w-48" />
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1280px] px-4 pt-5 lg:px-8">
        <nav aria-label="مسیر صفحه" className="flex items-center gap-1.5 text-xs text-[#6B7866]">
          <Link href="/" className="inline-flex items-center gap-1 hover:text-[#2D4C2B]">
            <Home className="h-3.5 w-3.5" />
            <span>خانه</span>
          </Link>
          <ChevronLeft className="h-3.5 w-3.5" />
          <Link href="/products" className="hover:text-[#2D4C2B]">
            محصولات
          </Link>
          {activeCategory && (
            <>
              <ChevronLeft className="h-3.5 w-3.5" />
              <span className="font-bold text-[#2D4C2B]">{activeCategory.name}</span>
            </>
          )}
        </nav>
      </div>

      {/* Main 2-column Catalog Layout */}
      <div className="mx-auto mt-5 max-w-[1280px] px-4 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Desktop Sidebar Filters (Right side in RTL) */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="padma-card sticky top-24 rounded-[22px] p-5">
              <div className="mb-4 flex items-center gap-2 border-b border-[#EAE0CB] pb-3">
                <SlidersHorizontal className="h-4 w-4 text-[#2D4C2B]" />
                <h2 className="text-base font-extrabold text-[#243B23]">فیلترها</h2>
              </div>
              {filterPanel}
            </div>
          </aside>

          {/* Main Product Grid Area */}
          <div className="lg:col-span-9">
            {/* Top Sort & View Toolbar */}
            <div className="padma-card mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3">
              <div className="flex flex-wrap items-center gap-2.5">
                {/* Mobile Filter Trigger */}
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2D4C2B] px-3.5 py-2 text-xs font-bold text-[#FBF7EE] lg:hidden"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>فیلترها</span>
                </button>

                <label htmlFor="sort-select" className="text-xs font-bold text-[#4D5D4B]">
                  مرتب‌سازی بر اساس:
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] px-3 py-1.5 text-xs font-semibold text-[#243B23] outline-none focus:border-[#2D4C2B]"
                >
                  <option value="bestseller">پرفروش‌ترین</option>
                  <option value="price-asc">ارزان‌ترین</option>
                  <option value="price-desc">گران‌ترین</option>
                  <option value="rating">بالاترین امتیاز</option>
                  <option value="discount">بیشترین تخفیف</option>
                </select>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-[#5E6C5B]">
                  {toPersianDigits(filteredProducts.length)} محصول یافت شد
                </span>

                <div className="hidden items-center gap-1 rounded-xl border border-[#DFD2B8] bg-[#F4ECD9] p-1 sm:flex">
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    aria-label="نمای شبکه‌ای"
                    className={`rounded-lg p-1.5 transition ${
                      viewMode === "grid"
                        ? "bg-[#2D4C2B] text-[#FBF7EE]"
                        : "text-[#5E6C5B] hover:text-[#243B23]"
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    aria-label="نمای لیستی"
                    className={`rounded-lg p-1.5 transition ${
                      viewMode === "list"
                        ? "bg-[#2D4C2B] text-[#FBF7EE]"
                        : "text-[#5E6C5B] hover:text-[#243B23]"
                    }`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Results */}
            {filteredProducts.length === 0 ? (
              <div className="padma-card flex flex-col items-center justify-center rounded-3xl px-6 py-16 text-center">
                <p className="text-base font-extrabold text-[#243B23]">
                  محصولی مطابق با فیلترهای انتخابی یافت نشد.
                </p>
                <p className="mt-2 text-xs text-[#64715F]">
                  می‌توانید فیلترها را تغییر دهید یا همه محصولات طبیعی پادما را مشاهده کنید.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 rounded-full bg-[#8E1F40] px-6 py-2.5 text-xs font-bold text-[#FBF7EE] transition hover:bg-[#711632]"
                >
                  نمایش همه محصولات
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} variant="catalog" />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.map((product) => {
                  const liked = hydrated && isWishlisted(product.id);
                  return (
                    <article
                      key={product.id}
                      className="padma-card flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center"
                    >
                      <Link
                        href={`/products/${product.slug}`}
                        className="relative h-40 w-full shrink-0 overflow-hidden rounded-xl bg-[#F3EBD8] sm:h-32 sm:w-32"
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="140px"
                          className="object-cover"
                        />
                        {product.discountPercent && (
                          <span className="absolute right-2 top-2 rounded-full bg-[#8E1F40] px-2 py-0.5 text-[11px] font-bold text-white">
                            {formatPercent(product.discountPercent)}
                          </span>
                        )}
                      </Link>
                      <div className="flex-1 min-w-0">
                        <span className="text-[11px] font-semibold text-[#64715F]">
                          {product.categoryName} • {product.brand}
                        </span>
                        <Link
                          href={`/products/${product.slug}`}
                          className="mt-1 block text-base font-extrabold text-[#243B23] hover:text-[#8E1F40]"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-1 line-clamp-2 text-xs leading-6 text-[#556352]">
                          {product.description}
                        </p>
                        <div className="mt-2 flex items-center gap-1.5 text-xs">
                          <Star className="h-3.5 w-3.5 fill-[#E3A62A] text-[#E3A62A]" />
                          <span className="font-bold">{formatRating(product.rating)}</span>
                          <span className="text-[#788474]">
                            ({toPersianDigits(product.reviewCount)} نظر)
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-row items-center justify-between gap-3 border-t border-[#EAE0CB] pt-3 sm:w-44 sm:flex-col sm:items-stretch sm:border-t-0 sm:border-r sm:pt-0 sm:pr-4">
                        <div className="text-right sm:text-center">
                          {product.originalPrice && (
                            <p className="text-xs text-[#8E9689] line-through">
                              {formatToman(product.originalPrice)}
                            </p>
                          )}
                          <p className="text-base font-extrabold text-[#8E1F40]">
                            {formatToman(product.price)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => addToCart(product.id, 1)}
                            disabled={!product.inStock}
                            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#2D4C2B] px-3 py-2 text-xs font-bold text-[#FBF7EE] hover:bg-[#213A1F] disabled:opacity-45"
                          >
                            <ShoppingCart className="h-3.5 w-3.5" />
                            <span>{product.inStock ? "افزودن" : "ناموجود"}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(product.id)}
                            aria-label="علاقه‌مندی"
                            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#DFD2B8] bg-[#F6EFE0] text-[#8E1F40]"
                          >
                            <Heart className={`h-4 w-4 ${liked ? "fill-[#8E1F40]" : ""}`} />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-[#1B2F1A]/60 backdrop-blur-[2px]"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative mr-0 flex h-full w-[88%] max-w-[360px] flex-col bg-[#FBF7EE] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5DAC4] bg-[#F4ECD9] px-5 py-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-[#2D4C2B]" />
                <span className="text-sm font-extrabold text-[#243B23]">فیلتر محصولات</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="بستن فیلترها"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#DFD2B8] bg-[#FBF7EE]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{filterPanel}</div>
          </div>
        </div>
      )}
    </div>
  );
}
