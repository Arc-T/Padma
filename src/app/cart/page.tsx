"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  X,
  CheckCircle2,
  Tag,
  Info,
  Gift,
  Truck,
  ArrowLeft,
  Home,
  ChevronLeft,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { FloralCornerOrnament, SectionRosette } from "@/components/brand/Ornaments";
import { formatToman, toPersianDigits } from "@/lib/persian";

export default function CartPage() {
  const {
    cart,
    getProduct,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartCount,
    cartSubtotal,
    productDiscountTotal,
    couponDiscountTotal,
    shippingCost,
    freeShippingThreshold,
    finalTotal,
    discountCode,
    applyDiscountCode,
    removeDiscountCode,
  } = useStore();

  const [couponInput, setCouponInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const recommended = PRODUCTS.filter(
    (p) => !cart.some((c) => c.productId === p.id) && p.inStock
  ).slice(0, 4);

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);
  const progressPercent = Math.min(100, Math.round((cartSubtotal / freeShippingThreshold) * 100));

  function handleApplyCoupon(e: React.FormEvent) {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyDiscountCode(couponInput);
    setCouponFeedback(res);
    if (res.ok) setCouponInput("");
  }

  return (
    <div className="pb-12">
      {/* Page Hero Banner matching Image 3 */}
      <section className="relative overflow-hidden border-b border-[#E3D7BF] bg-[#F4ECD9]">
        <FloralCornerOrnament
          variant="soft-parchment"
          className="pointer-events-none absolute -bottom-6 -left-6 h-40 w-40 opacity-85"
        />
        <FloralCornerOrnament
          variant="soft-parchment"
          flipX
          className="pointer-events-none absolute -top-10 -right-8 h-36 w-36 opacity-50"
        />

        <div className="relative z-10 mx-auto flex max-w-[1260px] flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div className="flex items-center gap-5">
            {/* Framed Shopping Bag Emblem (Right side in RTL matching Image 3) */}
            <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-[24px] padma-scallop-frame text-[#2D4C2B] sm:flex">
              <ShoppingBag className="h-9 w-9 stroke-[1.6]" />
            </div>

            <div>
              <nav aria-label="مسیر صفحه" className="mb-2 flex items-center gap-1.5 text-xs text-[#6B7866]">
                <Link href="/" className="inline-flex items-center gap-1 hover:text-[#2D4C2B]">
                  <Home className="h-3.5 w-3.5" />
                  <span>خانه</span>
                </Link>
                <ChevronLeft className="h-3.5 w-3.5" />
                <span className="font-bold text-[#2D4C2B]">سبد خرید</span>
              </nav>
              <h1 className="text-2xl font-black text-[#2D4C2B] sm:text-3xl">
                سبد خرید شما
              </h1>
              <p className="mt-1 text-xs font-medium text-[#5A6756] sm:text-sm">
                محصولات انتخابی شما در این بخش نمایش داده می‌شوند.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Cart Grid */}
      <div className="mx-auto mt-7 max-w-[1260px] px-4 lg:px-8">
        {cart.length === 0 ? (
          <div className="padma-card mx-auto max-w-xl rounded-[26px] px-6 py-14 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E6EAD8] text-[#2D4C2B]">
              <ShoppingBag className="h-8 w-8" />
            </div>
            <h2 className="mt-4 text-lg font-extrabold text-[#243B23]">
              سبد خرید شما در حال حاضر خالی است
            </h2>
            <p className="mt-2 text-xs leading-6 text-[#5E6C5B]">
              می‌توانید محصولات طبیعی مراقبت پوست، روغن‌های گیاهی و دمنوش‌های پادما را بررسی و به سبد خرید اضافه کنید.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#8E1F40] px-6 py-3 text-xs font-bold text-[#FBF7EE] transition hover:bg-[#711632]"
            >
              <span>مشاهده محصولات پادما</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Right Column (RTL start): Cart Table + Recommendations */}
            <div className="space-y-6 lg:col-span-8">
              <div className="padma-card overflow-hidden rounded-[24px]">
                {/* Desktop Table Header */}
                <div className="hidden grid-cols-12 items-center border-b border-[#E5DAC4] bg-[#F4ECD9]/85 px-5 py-3.5 text-xs font-extrabold text-[#3E4F3C] md:grid">
                  <div className="col-span-5">محصول</div>
                  <div className="col-span-2 text-center">قیمت واحد</div>
                  <div className="col-span-2 text-center">تعداد</div>
                  <div className="col-span-2 text-center">قیمت کل</div>
                  <div className="col-span-1 text-center">عملیات</div>
                </div>

                {/* Items */}
                <ul className="divide-y divide-[#ECE2CE]">
                  {cart.map((item) => {
                    const product = getProduct(item.productId);
                    if (!product) return null;

                    return (
                      <li
                        key={item.productId}
                        className="grid grid-cols-1 items-center gap-4 p-4 sm:p-5 md:grid-cols-12"
                      >
                        {/* Product details */}
                        <div className="flex items-center gap-3.5 md:col-span-5">
                          <Link
                            href={`/products/${product.slug}`}
                            className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#E5DAC4] bg-[#F3EBD8]"
                          >
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </Link>
                          <div className="min-w-0">
                            <Link
                              href={`/products/${product.slug}`}
                              className="line-clamp-1 text-sm font-extrabold text-[#243B23] hover:text-[#8E1F40]"
                            >
                              {product.name}
                            </Link>
                            <p className="mt-1 text-xs text-[#6B7866]">حجم: {product.volume}</p>
                            <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#2D4C2B]">
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#43823D]" />
                              <span>موجود در انبار</span>
                            </span>
                          </div>
                        </div>

                        {/* Unit price */}
                        <div className="flex items-center justify-between text-xs md:col-span-2 md:justify-center">
                          <span className="text-[#6B7866] md:hidden">قیمت واحد:</span>
                          <span className="font-bold text-[#3D4E3B]">
                            {formatToman(product.price)}
                          </span>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between md:col-span-2 md:justify-center">
                          <span className="text-xs text-[#6B7866] md:hidden">تعداد:</span>
                          <div className="inline-flex items-center rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] p-1">
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, item.quantity + 1)}
                              aria-label="افزایش تعداد"
                              className="flex h-7 w-7 items-center justify-center rounded-lg text-[#243B23] hover:bg-[#E7DCC4]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[28px] text-center text-xs font-extrabold text-[#243B23]">
                              {toPersianDigits(item.quantity)}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, item.quantity - 1)}
                              aria-label="کاهش تعداد"
                              className="flex h-7 w-7 items-center justify-center rounded-lg text-[#243B23] hover:bg-[#E7DCC4]"
                            >
                              {item.quantity === 1 ? (
                                <Trash2 className="h-3.5 w-3.5 text-[#8E1F40]" />
                              ) : (
                                <Minus className="h-3.5 w-3.5" />
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Line Total */}
                        <div className="flex items-center justify-between text-xs md:col-span-2 md:justify-center">
                          <span className="text-[#6B7866] md:hidden">قیمت کل:</span>
                          <span className="text-sm font-extrabold text-[#2D4C2B]">
                            {formatToman(product.price * item.quantity)}
                          </span>
                        </div>

                        {/* Remove button */}
                        <div className="flex justify-end md:col-span-1 md:justify-center">
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            aria-label={`حذف ${product.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5DAC4] bg-[#F6EFE0] text-[#6B7866] transition hover:border-[#8E1F40] hover:text-[#8E1F40]"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Recommended Products («شاید به این محصولات علاقه‌مند باشید») matching Image 3 */}
              <div className="padma-card rounded-[24px] p-5">
                <div className="mb-4 flex items-center gap-2">
                  <SectionRosette className="h-5 w-5" />
                  <h2 className="text-base font-extrabold text-[#243B23]">
                    شاید به این محصولات علاقه‌مند باشید
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                  {recommended.map((item) => (
                    <ProductCard key={item.id} product={item} variant="compact" />
                  ))}
                </div>
              </div>
            </div>

            {/* Left Column (RTL end): Order Summary + Free Shipping Banner matching Image 3 */}
            <aside className="space-y-5 lg:col-span-4">
              <div className="padma-card sticky top-24 rounded-[24px] p-5 sm:p-6">
                <div className="flex items-center gap-2 border-b border-[#EAE0CB] pb-3.5">
                  <Tag className="h-5 w-5 text-[#2D4C2B]" />
                  <h2 className="text-lg font-extrabold text-[#243B23]">خلاصه سفارش</h2>
                </div>

                {/* Price Breakdown */}
                <dl className="mt-4 space-y-3 text-xs sm:text-[13px]">
                  <div className="flex items-center justify-between text-[#465644]">
                    <dt>جمع محصولات ({toPersianDigits(cartCount)} کالا)</dt>
                    <dd className="font-bold text-[#243B23]">
                      {formatToman(cartSubtotal + productDiscountTotal)}
                    </dd>
                  </div>

                  {(productDiscountTotal > 0 || couponDiscountTotal > 0) && (
                    <div className="flex items-center justify-between text-[#2D6A2E]">
                      <dt>سود شما از تخفیف‌ها</dt>
                      <dd className="inline-flex items-center gap-1 font-bold">
                        <span>{formatToman(productDiscountTotal + couponDiscountTotal)}</span>
                        <span aria-hidden="true">−</span>
                      </dd>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[#465644]">
                    <dt className="inline-flex items-center gap-1">
                      <span>هزینه ارسال</span>
                      <span
                        title="ارسال رایگان برای سفارش‌های بالای ۱٬۵۰۰٬۰۰۰ تومان"
                        className="text-[#7C8877]"
                      >
                        <Info className="h-3.5 w-3.5" />
                      </span>
                    </dt>
                    <dd className="font-bold text-[#243B23]">
                      {shippingCost === 0 ? (
                        <span className="text-[#2D6A2E]">رایگان</span>
                      ) : (
                        formatToman(shippingCost)
                      )}
                    </dd>
                  </div>
                </dl>

                {/* Discount Code Box */}
                <div className="mt-4 border-t border-[#EAE0CB] pt-4">
                  <p className="mb-2 text-xs font-bold text-[#3D4E3B]">کد تخفیف دارید؟</p>
                  {discountCode ? (
                    <div className="flex items-center justify-between rounded-xl border border-[#B9CBB3] bg-[#E8EFE5] px-3 py-2 text-xs">
                      <span className="font-bold text-[#2D4C2B]">
                        کد {discountCode} فعال است
                      </span>
                      <button
                        type="button"
                        onClick={removeDiscountCode}
                        className="text-[11px] font-bold text-[#8E1F40] hover:underline"
                      >
                        حذف
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <input
                        type="text"
                        dir="ltr"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="PADMA10"
                        aria-label="کد تخفیف"
                        className="flex-1 rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] px-3 py-2 text-left text-xs text-[#243B23] outline-none focus:border-[#2D4C2B]"
                      />
                      <button
                        type="submit"
                        className="rounded-xl bg-[#2D4C2B] px-4 py-2 text-xs font-bold text-[#FBF7EE] transition hover:bg-[#213A1F]"
                      >
                        اعمال
                      </button>
                    </form>
                  )}
                  {couponFeedback && (
                    <p
                      className={`mt-1.5 text-[11px] font-medium ${
                        couponFeedback.ok ? "text-[#2D6A2E]" : "text-[#8E1F40]"
                      }`}
                    >
                      {couponFeedback.message}
                    </p>
                  )}
                </div>

                {/* Final Total */}
                <div className="mt-5 flex items-center justify-between border-t border-[#EAE0CB] pt-4">
                  <span className="text-sm font-extrabold text-[#243B23]">مبلغ نهایی</span>
                  <span className="text-xl font-black text-[#8E1F40]">
                    {formatToman(finalTotal)}
                  </span>
                </div>

                {/* Primary & Secondary Actions matching Image 3 */}
                <div className="mt-5 space-y-2.5">
                  <Link
                    href="/checkout"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#8E1F40] py-3.5 text-sm font-extrabold text-[#FBF7EE] shadow-md transition hover:bg-[#711632]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>تکمیل فرآیند خرید</span>
                  </Link>

                  <button
                    type="button"
                    onClick={clearCart}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#DFD2B8] bg-[#F6EFE0] py-2.5 text-xs font-bold text-[#596856] transition hover:border-[#8E1F40] hover:text-[#8E1F40]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>خالی کردن سبد خرید</span>
                  </button>
                </div>
              </div>

              {/* Free Shipping Promo Card matching Image 3 */}
              <div className="relative overflow-hidden rounded-[22px] border border-[#E2D5BC] bg-gradient-to-br from-[#F7F1E2] to-[#ECE2CB] p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FBF7EE] text-[#8E1F40] shadow-sm border border-[#E2D5BC]">
                    <Gift className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    {remainingForFreeShipping === 0 ? (
                      <p className="text-xs font-extrabold leading-6 text-[#2D4C2B]">
                        تبریک! سفارش شما شامل ارسال رایگان سراسری پادما شد.
                      </p>
                    ) : (
                      <p className="text-xs font-extrabold leading-6 text-[#243B23]">
                        با خرید بالای ۱٬۵۰۰٬۰۰۰ تومان ارسال رایگان دریافت کنید.
                      </p>
                    )}
                    {remainingForFreeShipping > 0 && (
                      <p className="mt-1 text-[11px] text-[#5B6958]">
                        تنها {formatToman(remainingForFreeShipping)} تا ارسال رایگان باقی مانده است.
                      </p>
                    )}
                  </div>
                </div>
                <div className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-[#DFD3BA]">
                  <div
                    className="h-full rounded-full bg-[#2D4C2B] transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-end gap-1.5 text-[11px] font-semibold text-[#2D4C2B]">
                  <Truck className="h-3.5 w-3.5" />
                  <span>بسته‌بندی ایمن و دوستدار طبیعت</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
