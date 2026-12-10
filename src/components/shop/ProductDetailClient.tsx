"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Star,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingCart,
  Heart,
  Truck,
  ShieldCheck,
  Headphones,
  ZoomIn,
  X,
  ArrowLeft,
  ChevronLeft,
  Home,
  Leaf,
  BookOpen,
  FlaskConical,
} from "lucide-react";
import { Product, ProductReview } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/shop/ProductCard";
import { FloralCornerOrnament, SectionRosette } from "@/components/brand/Ornaments";
import { formatPercent, formatRating, formatToman, toPersianDigits } from "@/lib/persian";

type TabId = "description" | "specs" | "usage" | "reviews";

export function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const { addToCart, toggleWishlist, isWishlisted, hydrated, showToast } = useStore();
  const [selectedImage, setSelectedImage] = useState<string>(product.image);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<TabId>("description");
  const [localReviews, setLocalReviews] = useState<ProductReview[]>(product.reviews);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewerComment, setReviewerComment] = useState("");
  const [reviewerRating, setReviewerRating] = useState(5);

  const liked = hydrated && isWishlisted(product.id);

  function handleAddReview(e: React.FormEvent) {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewerComment.trim()) {
      showToast("لطفاً نام و متن دیدگاه خود را وارد کنید.", "error");
      return;
    }
    const created: ProductReview = {
      id: `user-rev-${Date.now()}`,
      author: reviewerName.trim(),
      date: "۱۴۰۴/۰۹/۲۰",
      rating: reviewerRating,
      comment: reviewerComment.trim(),
    };
    setLocalReviews((prev) => [created, ...prev]);
    setReviewerName("");
    setReviewerComment("");
    setReviewerRating(5);
    showToast("دیدگاه شما با موفقیت ثبت شد.", "success");
  }

  return (
    <div className="mx-auto max-w-[1260px] px-4 py-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="مسیر محصول"
        className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#6B7866]"
      >
        <Link href="/" className="inline-flex items-center gap-1 hover:text-[#2D4C2B]">
          <Home className="h-3.5 w-3.5" />
          <span>خانه</span>
        </Link>
        <ChevronLeft className="h-3.5 w-3.5" />
        <Link
          href={`/products?category=${product.categorySlug}`}
          className="hover:text-[#2D4C2B]"
        >
          {product.categoryName}
        </Link>
        <ChevronLeft className="h-3.5 w-3.5" />
        <span className="font-bold text-[#2D4C2B]">{product.name}</span>
      </nav>

      {/* Top Product Hero Grid matching Image 2 */}
      <section className="padma-card relative overflow-hidden rounded-[26px] p-5 sm:p-7 lg:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Gallery Column (Right in RTL — matching Image 2 where main photo + vertical thumbs are on right) */}
          <div className="lg:col-span-6 flex flex-col-reverse gap-3 sm:flex-row">
            {/* Main Large Image */}
            <div className="relative flex-1 aspect-square overflow-hidden rounded-2xl border border-[#E5DAC4] bg-[#F3EBD8]">
              <Image
                src={selectedImage}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-all duration-300"
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="بزرگ‌نمایی تصویر محصول"
                className="absolute left-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD2B8] bg-[#FBF7EE]/90 text-[#243B23] shadow-sm transition hover:bg-white"
              >
                <ZoomIn className="h-5 w-5" />
              </button>
            </div>

            {/* Vertical Thumbnails */}
            <div className="flex flex-row gap-2.5 sm:w-20 sm:flex-col">
              {product.gallery.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImage(img)}
                  aria-label={`تصویر ${toPersianDigits(idx + 1)} محصول`}
                  className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-[#F3EBD8] transition sm:h-20 sm:w-20 ${
                    selectedImage === img
                      ? "border-[#8E1F40] shadow-md"
                      : "border-[#E3D8C2] opacity-80 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} - نما ${idx + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Info & Purchase Column (Left in RTL) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-[#E6EAD8] px-3 py-1 text-[11px] font-bold text-[#2D4C2B]">
                    {product.categoryName} • برند {product.brand}
                  </span>
                  <h1 className="mt-3 text-2xl font-black leading-snug text-[#243B23] sm:text-3xl">
                    {product.name}
                  </h1>
                  <p className="mt-1.5 text-sm font-medium text-[#5A6856]">
                    {product.tagline}
                  </p>
                </div>

                {product.discountPercent && (
                  <span className="shrink-0 rounded-full bg-[#8E1F40] px-3.5 py-1.5 text-xs font-extrabold text-[#FBF7EE] shadow-sm">
                    {formatPercent(product.discountPercent)} تخفیف
                  </span>
                )}
              </div>

              {/* Rating */}
              <div className="mt-4 flex items-center gap-2 text-xs">
                <div className="flex items-center gap-0.5 text-[#E3A62A]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-4 w-4 ${
                        star <= Math.round(product.rating)
                          ? "fill-[#E3A62A]"
                          : "text-[#D9CEB8]"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-extrabold text-[#243B23]">
                  {formatRating(product.rating)}
                </span>
                <span className="text-[#6F7B6A]">
                  ({toPersianDigits(product.reviewCount + (localReviews.length - product.reviews.length))} نظر)
                </span>
              </div>

              {/* Price */}
              <div className="mt-5 flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-black text-[#8E1F40]">
                  {formatToman(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-base font-medium text-[#8B9285] line-through">
                    {formatToman(product.originalPrice)}
                  </span>
                )}
              </div>

              {/* Availability & Volume */}
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold">
                {product.inStock ? (
                  <span className="inline-flex items-center gap-1.5 text-[#2D4C2B]">
                    <CheckCircle2 className="h-4 w-4 text-[#43823D]" />
                    <span>موجود در انبار</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[#8E1F40]">
                    <span>ناموجود (به‌زودی شارژ می‌شود)</span>
                  </span>
                )}
                <span className="text-[#6B7866]">حجم / بسته: {product.volume}</span>
              </div>

              {/* Purchase Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {/* Quantity Stepper */}
                <div className="inline-flex items-center rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="افزایش تعداد"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-[#243B23] transition hover:bg-[#E7DCC4]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                  <span className="min-w-[36px] text-center text-sm font-extrabold text-[#243B23]">
                    {toPersianDigits(quantity)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="کاهش تعداد"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-[#243B23] transition hover:bg-[#E7DCC4]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                </div>

                {/* Primary Burgundy Add to Cart CTA matching Image 2 */}
                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() => addToCart(product.id, quantity)}
                  className="flex flex-1 min-w-[200px] items-center justify-center gap-2.5 rounded-xl bg-[#8E1F40] px-6 py-3.5 text-sm font-extrabold text-[#FBF7EE] shadow-md transition hover:bg-[#711632] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-[#9BA596]"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>{product.inStock ? "افزودن به سبد خرید" : "ناموجود در انبار"}</span>
                </button>

                {/* Wishlist Square Button */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={liked ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
                  className="flex h-[50px] w-[50px] items-center justify-center rounded-xl border border-[#DFD2B8] bg-[#F6EFE0] text-[#8E1F40] transition hover:border-[#8E1F40]"
                >
                  <Heart className={`h-5 w-5 ${liked ? "fill-[#8E1F40]" : ""}`} />
                </button>
              </div>
            </div>

            {/* 3 Mini Trust Badges matching Image 2 */}
            <div className="mt-7 grid grid-cols-3 divide-x divide-x-reverse divide-[#E5DAC4] rounded-2xl border border-[#E5DAC4] bg-[#F5EEDD]/70 py-3 text-center">
              <div className="flex flex-col items-center gap-1 px-2 sm:flex-row sm:justify-center">
                <Headphones className="h-4 w-4 text-[#2D4C2B]" />
                <span className="text-[11px] font-bold text-[#354734]">پشتیبانی حرفه‌ای</span>
              </div>
              <div className="flex flex-col items-center gap-1 px-2 sm:flex-row sm:justify-center">
                <ShieldCheck className="h-4 w-4 text-[#2D4C2B]" />
                <span className="text-[11px] font-bold text-[#354734]">ضمانت اصالت کالا</span>
              </div>
              <div className="flex flex-col items-center gap-1 px-2 sm:flex-row sm:justify-center">
                <Truck className="h-4 w-4 text-[#2D4C2B]" />
                <span className="text-[11px] font-bold text-[#354734]">ارسال سریع</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabbed Details Card matching Image 2 */}
      <section className="padma-card mt-8 overflow-hidden rounded-[26px]">
        {/* Tab Bar */}
        <div
          role="tablist"
          aria-label="جزئیات محصول"
          className="flex overflow-x-auto border-b border-[#E5DAC4] bg-[#F4ECD9]/75 px-4 pt-3 sm:px-6"
        >
          {(
            [
              { id: "description", label: "توضیحات محصول" },
              { id: "specs", label: "مشخصات فنی" },
              { id: "usage", label: "نحوه مصرف و ترکیبات" },
              {
                id: "reviews",
                label: `نظرات کاربران (${toPersianDigits(localReviews.length)})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 border-b-2 px-5 py-3 text-xs font-extrabold transition sm:text-sm ${
                activeTab === tab.id
                  ? "border-[#8E1F40] bg-[#FBF7EE] text-[#8E1F40] rounded-t-xl"
                  : "border-transparent text-[#556452] hover:text-[#243B23]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-5 sm:p-8">
          {activeTab === "description" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 items-center">
                {/* Product Intro */}
                <div className="lg:col-span-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <SectionRosette className="h-5 w-5" />
                    <h2 className="text-lg font-extrabold text-[#243B23]">معرفی محصول</h2>
                  </div>
                  <p className="text-[13.5px] leading-8 text-[#425240]">
                    {product.description}
                  </p>
                </div>

                {/* Benefits Checklist */}
                <div className="lg:col-span-4 lg:border-r lg:border-[#E6DBC5] lg:pr-6 space-y-3">
                  <h3 className="text-base font-extrabold text-[#243B23]">خواص و مزایا</h3>
                  <ul className="space-y-2.5">
                    {product.benefits.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-[13px] font-medium text-[#374836]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#43823D]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Botanical Editorial Photo */}
                <div className="lg:col-span-4">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E5DAC4] bg-[#F3EBD8]">
                    <Image
                      src={product.gallery[1] || product.image}
                      alt={`ترکیبات طبیعی ${product.name}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Traditional Uses vs. Scientific Evidence Distinction (Herbal Products) */}
              {(product.traditionalUses || product.scientificNotes) && (
                <div className="grid grid-cols-1 gap-4 border-t border-[#E6DBC5] pt-6 md:grid-cols-2">
                  {product.traditionalUses && (
                    <div className="rounded-2xl border border-[#DFD2B8] bg-[#F5EEDD]/75 p-5">
                      <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#2D4C2B]">
                        <BookOpen className="h-4 w-4 text-[#8E1F40]" />
                        <span>کاربردها در طب سنتی ایران</span>
                      </h3>
                      <ul className="mt-3 space-y-2 text-xs leading-7 text-[#455543]">
                        {product.traditionalUses.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {product.scientificNotes && (
                    <div className="rounded-2xl border border-[#C9D6C1] bg-[#E9EFE4]/70 p-5">
                      <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#2D4C2B]">
                        <FlaskConical className="h-4 w-4 text-[#2D4C2B]" />
                        <span>یافته‌های علمی و شفافیت مصرف</span>
                      </h3>
                      <ul className="mt-3 space-y-2 text-xs leading-7 text-[#3C4D3B]">
                        {product.scientificNotes.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === "specs" && (
            <div className="max-w-2xl">
              <h2 className="mb-4 text-base font-extrabold text-[#243B23]">
                مشخصات فنی محصول
              </h2>
              <dl className="divide-y divide-[#EAE0CB] overflow-hidden rounded-2xl border border-[#E5DAC4]">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-3 gap-4 bg-[#FBF7EE] px-4 py-3 text-xs sm:text-sm"
                  >
                    <dt className="font-bold text-[#5E6B5A]">{spec.label}</dt>
                    <dd className="col-span-2 font-semibold text-[#243B23]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {activeTab === "usage" && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#E5DAC4] bg-[#F6EFE0]/70 p-5">
                <h2 className="mb-3 flex items-center gap-2 text-base font-extrabold text-[#243B23]">
                  <Leaf className="h-4 w-4 text-[#2D4C2B]" />
                  <span>ترکیبات طبیعی</span>
                </h2>
                <ul className="space-y-2 text-xs leading-7 text-[#41503E] sm:text-[13px]">
                  {product.ingredients.map((ing) => (
                    <li key={ing} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8E1F40]" />
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E5DAC4] bg-[#F6EFE0]/70 p-5">
                <h2 className="mb-3 text-base font-extrabold text-[#243B23]">
                  روش و نکات مصرف
                </h2>
                <ol className="space-y-2.5 text-xs leading-7 text-[#41503E] sm:text-[13px]">
                  {product.howToUse.map((step, idx) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2D4C2B] text-[11px] font-bold text-[#FBF7EE]">
                        {toPersianDigits(idx + 1)}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4">
                {localReviews.length === 0 ? (
                  <p className="rounded-2xl border border-[#E5DAC4] bg-[#F5EEDD] p-5 text-xs text-[#5B6958]">
                    هنوز دیدگاهی برای این محصول ثبت نشده است. نخستین نفری باشید که تجربه خود را می‌نویسید.
                  </p>
                ) : (
                  localReviews.map((rev) => (
                    <article
                      key={rev.id}
                      className="rounded-2xl border border-[#E5DAC4] bg-[#F7F1E3] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-[#243B23]">
                          {rev.author}
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-0.5 text-[#E3A62A]">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className={`h-3.5 w-3.5 ${
                                  s <= rev.rating ? "fill-[#E3A62A]" : "text-[#D8CEB9]"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-[11px] text-[#758170]">{rev.date}</span>
                        </div>
                      </div>
                      <p className="mt-2.5 text-xs leading-7 text-[#425240]">{rev.comment}</p>
                    </article>
                  ))
                )}
              </div>

              {/* Add Review Form */}
              <form
                onSubmit={handleAddReview}
                className="lg:col-span-5 rounded-2xl border border-[#E5DAC4] bg-[#F5EEDD]/70 p-5 space-y-3.5"
              >
                <h3 className="text-sm font-extrabold text-[#243B23]">ثبت دیدگاه شما</h3>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#4E5D4B]">
                    نام شما
                  </label>
                  <input
                    type="text"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="مثال: سارا کریمی"
                    className="w-full rounded-xl border border-[#DFD2B8] bg-[#FBF7EE] px-3 py-2 text-xs text-[#243B23] outline-none focus:border-[#2D4C2B]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#4E5D4B]">
                    امتیاز
                  </label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setReviewerRating(val)}
                        aria-label={`امتیاز ${toPersianDigits(val)}`}
                        className="p-0.5"
                      >
                        <Star
                          className={`h-5 w-5 ${
                            val <= reviewerRating
                              ? "fill-[#E3A62A] text-[#E3A62A]"
                              : "text-[#CFC3AC]"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#4E5D4B]">
                    متن دیدگاه
                  </label>
                  <textarea
                    rows={3}
                    value={reviewerComment}
                    onChange={(e) => setReviewerComment(e.target.value)}
                    placeholder="تجربه خود از استفاده این محصول را بنویسید..."
                    className="w-full rounded-xl border border-[#DFD2B8] bg-[#FBF7EE] px-3 py-2 text-xs text-[#243B23] outline-none focus:border-[#2D4C2B]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#2D4C2B] py-2.5 text-xs font-bold text-[#FBF7EE] transition hover:bg-[#213A1F]"
                >
                  ارسال دیدگاه
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* Similar Products («محصولات مشابه») matching Image 2 */}
      <section className="mt-12">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <SectionRosette className="h-6 w-6" />
            <h2 className="text-xl font-extrabold text-[#243B23]">محصولات مشابه</h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2D4C2B] hover:text-[#8E1F40]"
          >
            <span>مشاهده همه</span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} variant="catalog" />
          ))}
        </div>
      </section>

      {/* Full-Width Botanical Banner matching Image 2 bottom */}
      <section className="relative mt-12 overflow-hidden rounded-[26px] bg-[#284426] text-[#FBF7EE] shadow-lg">
        <Image
          src="/images/brand-mortar-pestle.jpg"
          alt="زیبایی طبیعی، سلامتی ماندگار با محصولات اصیل پادما"
          fill
          sizes="100vw"
          className="object-cover object-left opacity-45"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(270deg, rgba(35,62,33,0.92) 0%, rgba(35,62,33,0.78) 55%, rgba(35,62,33,0.35) 100%)",
          }}
        />
        <FloralCornerOrnament
          variant="gold-dark"
          flipX
          className="pointer-events-none absolute -bottom-8 -right-6 h-36 w-36 opacity-80"
        />
        <FloralCornerOrnament
          variant="gold-dark"
          className="pointer-events-none absolute -bottom-8 -left-6 h-36 w-36 opacity-80"
        />
        <div className="relative z-10 flex flex-col items-center justify-between gap-5 px-7 py-9 text-center sm:flex-row sm:text-right lg:px-14">
          <div>
            <h2 className="text-2xl font-black text-[#F5E7C3] sm:text-3xl">
              زیبایی طبیعی، سلامتی ماندگار
            </h2>
            <p className="mt-1.5 text-sm text-[#DCE7D2]">
              با محصولات اصیل و گیاهی پادما، مراقبتی ملایم و مطمئن را تجربه کنید.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F6EFE0] px-6 py-3 text-xs font-extrabold text-[#243B23] shadow-md transition hover:bg-white"
          >
            <span>مشاهده همه محصولات</span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Lightbox Modal for Zoom */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#182B17]/85 p-4 backdrop-blur-sm"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-hidden rounded-3xl border border-[#DFD2B8] bg-[#FBF7EE] p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="بستن بزرگ‌نمایی"
              className="absolute left-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#243B23] text-[#FBF7EE]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl">
              <Image
                src={selectedImage}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 680px"
                className="object-contain bg-[#F3EBD8]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
