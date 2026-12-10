"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  ShieldCheck,
  Truck,
  CreditCard,
  MapPin,
  ArrowLeft,
  Home,
  ChevronLeft,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { DemoOrder } from "@/data/account";
import { formatToman, toPersianDigits } from "@/lib/persian";
import { SectionRosette } from "@/components/brand/Ornaments";

const DELIVERY_METHODS = [
  {
    id: "pishtaz",
    title: "پست پیشتاز سراسر کشور",
    desc: "تحویل ۲ تا ۴ روز کاری با بسته‌بندی ایمن",
    extraCost: 0,
  },
  {
    id: "express",
    title: "پیک سریع پادما (ویژه تهران)",
    desc: "تحویل در همان روز یا روز کاری بعد با هماهنگی",
    extraCost: 35000,
  },
] as const;

const PAYMENT_METHODS = [
  {
    id: "online",
    title: "پرداخت آنلاین شاپرک (نسخه نمایشی)",
    desc: "پرداخت ایمن با کلیه کارت‌های عضو شتاب — آماده اتصال به درگاه واقعی",
  },
  {
    id: "cod",
    title: "پرداخت هنگام تحویل (تهران)",
    desc: "تسویه با کارت‌خوان سیار هنگام تحویل مرسوله",
  },
] as const;

export default function CheckoutPage() {
  const {
    cart,
    getProduct,
    addresses,
    userProfile,
    cartSubtotal,
    couponDiscountTotal,
    shippingCost,
    finalTotal,
    placeOrder,
  } = useStore();

  const defaultAddr = addresses[0];
  const [recipient, setRecipient] = useState(defaultAddr?.recipient || userProfile.name);
  const [phone, setPhone] = useState(defaultAddr?.phone || userProfile.phone);
  const [email, setEmail] = useState(userProfile.email);
  const [city, setCity] = useState(defaultAddr?.city || "تهران");
  const [address, setAddress] = useState(
    defaultAddr?.fullAddress || "تهران، خیابان ولیعصر، پلاک ۱۲۳، واحد ۴"
  );
  const [postalCode, setPostalCode] = useState(defaultAddr?.postalCode || "۱۴۱۵۵-۶۳۱۱");
  const [notes, setNotes] = useState("");
  const [deliveryId, setDeliveryId] = useState<(typeof DELIVERY_METHODS)[number]["id"]>("pishtaz");
  const [paymentId, setPaymentId] = useState<(typeof PAYMENT_METHODS)[number]["id"]>("online");
  const [error, setError] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState<DemoOrder | null>(null);

  const selectedDelivery = DELIVERY_METHODS.find((m) => m.id === deliveryId) || DELIVERY_METHODS[0];
  const selectedPayment = PAYMENT_METHODS.find((m) => m.id === paymentId) || PAYMENT_METHODS[0];
  const payableTotal = finalTotal + selectedDelivery.extraCost;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!recipient.trim() || !phone.trim() || !address.trim()) {
      setError("لطفاً نام گیرنده، شماره تماس و نشانی دقیق ارسال را کامل وارد کنید.");
      return;
    }
    setError("");
    const order = placeOrder({
      recipient: recipient.trim(),
      phone: phone.trim(),
      address: `${city}، ${address.trim()}`,
      deliveryLabel: selectedDelivery.title,
      paymentLabel: selectedPayment.title,
    });
    setConfirmedOrder(order);
  }

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-14">
        <div className="padma-card rounded-[28px] p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E6EAD8] text-[#2D4C2B]">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#F3EBD8] px-3.5 py-1 text-xs font-bold text-[#8E1F40]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>سفارش آزمایشی شما ثبت شد</span>
          </span>
          <h1 className="mt-3 text-2xl font-black text-[#243B23]">
            سپاس از اعتماد شما به پادما
          </h1>
          <p className="mt-2 text-sm leading-7 text-[#4D5D4B]">
            سفارش شما با کد پیگیری{" "}
            <strong className="font-black text-[#8E1F40]">{confirmedOrder.id}</strong>{" "}
            با موفقیت ثبت شد و اکنون در بخش «سفارش‌های من» قابل مشاهده است.
          </p>

          <div className="mt-6 rounded-2xl border border-[#E5DAC4] bg-[#F5EEDD] p-4 text-right text-xs space-y-2">
            <p>
              <strong className="text-[#243B23]">اقلام سفارش:</strong>{" "}
              <span className="text-[#4D5D4B]">{confirmedOrder.itemsSummary}</span>
            </p>
            <p>
              <strong className="text-[#243B23]">نشانی ارسال:</strong>{" "}
              <span className="text-[#4D5D4B]">{confirmedOrder.shippingAddress}</span>
            </p>
            <p>
              <strong className="text-[#243B23]">مبلغ کل:</strong>{" "}
              <span className="font-bold text-[#8E1F40]">
                {formatToman(confirmedOrder.total)}
              </span>
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/account"
              className="inline-flex items-center gap-2 rounded-full bg-[#2D4C2B] px-6 py-3 text-xs font-bold text-[#FBF7EE] hover:bg-[#213A1F]"
            >
              <span>مشاهده در حساب کاربری</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full border border-[#DFD2B8] bg-[#FBF7EE] px-6 py-3 text-xs font-bold text-[#243B23] hover:border-[#2D4C2B]"
            >
              <span>ادامه خرید</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1260px] px-4 py-7 lg:px-8">
      <nav aria-label="مسیر صفحه" className="mb-4 flex items-center gap-1.5 text-xs text-[#6B7866]">
        <Link href="/" className="inline-flex items-center gap-1 hover:text-[#2D4C2B]">
          <Home className="h-3.5 w-3.5" />
          <span>خانه</span>
        </Link>
        <ChevronLeft className="h-3.5 w-3.5" />
        <Link href="/cart" className="hover:text-[#2D4C2B]">
          سبد خرید
        </Link>
        <ChevronLeft className="h-3.5 w-3.5" />
        <span className="font-bold text-[#2D4C2B]">تسویه حساب و ثبت سفارش</span>
      </nav>

      <div className="mb-6 flex items-center gap-2.5">
        <SectionRosette className="h-6 w-6" />
        <h1 className="text-2xl font-black text-[#243B23]">تکمیل فرآیند خرید</h1>
      </div>

      {cart.length === 0 ? (
        <div className="padma-card rounded-3xl p-10 text-center">
          <p className="text-sm font-bold text-[#243B23]">سبد خرید شما خالی است.</p>
          <Link
            href="/products"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#8E1F40] px-6 py-2.5 text-xs font-bold text-[#FBF7EE]"
          >
            <span>رفتن به فروشگاه</span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Right Form Steps */}
          <div className="space-y-6 lg:col-span-8">
            {/* Step 1: Customer & Shipping Address */}
            <section className="padma-card rounded-[24px] p-5 sm:p-6">
              <div className="mb-5 flex items-center gap-2 border-b border-[#EAE0CB] pb-3">
                <MapPin className="h-5 w-5 text-[#2D4C2B]" />
                <h2 className="text-base font-extrabold text-[#243B23]">
                  ۱. اطلاعات گیرنده و نشانی ارسال
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#3D4E3B]">
                    نام و نام خانوادگی *
                  </label>
                  <input
                    type="text"
                    required
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] px-3.5 py-2.5 text-xs text-[#243B23] outline-none focus:border-[#2D4C2B]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#3D4E3B]">
                    شماره تلفن همراه *
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] px-3.5 py-2.5 text-left text-xs text-[#243B23] outline-none focus:border-[#2D4C2B]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#3D4E3B]">
                    ایمیل (اختیاری)
                  </label>
                  <input
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] px-3.5 py-2.5 text-left text-xs text-[#243B23] outline-none focus:border-[#2D4C2B]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#3D4E3B]">
                    شهر و استان *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] px-3.5 py-2.5 text-xs text-[#243B23] outline-none focus:border-[#2D4C2B]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-bold text-[#3D4E3B]">
                    نشانی دقیق پستی *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] px-3.5 py-2.5 text-xs text-[#243B23] outline-none focus:border-[#2D4C2B]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#3D4E3B]">
                    کد پستی
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] px-3.5 py-2.5 text-left text-xs text-[#243B23] outline-none focus:border-[#2D4C2B]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#3D4E3B]">
                    یادداشت سفارش (اختیاری)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="ساعت مناسب تحویل یا توضیح تکمیلی"
                    className="w-full rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] px-3.5 py-2.5 text-xs text-[#243B23] outline-none focus:border-[#2D4C2B]"
                  />
                </div>
              </div>
            </section>

            {/* Step 2: Delivery Method */}
            <section className="padma-card rounded-[24px] p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2 border-b border-[#EAE0CB] pb-3">
                <Truck className="h-5 w-5 text-[#2D4C2B]" />
                <h2 className="text-base font-extrabold text-[#243B23]">۲. روش ارسال</h2>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {DELIVERY_METHODS.map((method) => (
                  <label
                    key={method.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                      deliveryId === method.id
                        ? "border-[#2D4C2B] bg-[#E9EFE4]/70"
                        : "border-[#E5DAC4] bg-[#F7F1E3] hover:border-[#C7B593]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryId === method.id}
                      onChange={() => setDeliveryId(method.id)}
                      className="mt-1 accent-[#2D4C2B]"
                    />
                    <div className="text-xs">
                      <p className="font-extrabold text-[#243B23]">{method.title}</p>
                      <p className="mt-1 text-[#5A6856]">{method.desc}</p>
                      <p className="mt-1.5 font-bold text-[#8E1F40]">
                        {method.extraCost === 0
                          ? shippingCost === 0
                            ? "رایگان"
                            : formatToman(shippingCost)
                          : `+ ${formatToman(method.extraCost)}`}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            </section>

            {/* Step 3: Payment Method */}
            <section className="padma-card rounded-[24px] p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2 border-b border-[#EAE0CB] pb-3">
                <CreditCard className="h-5 w-5 text-[#2D4C2B]" />
                <h2 className="text-base font-extrabold text-[#243B23]">۳. روش پرداخت</h2>
              </div>
              <div className="space-y-3">
                {PAYMENT_METHODS.map((method) => (
                  <label
                    key={method.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                      paymentId === method.id
                        ? "border-[#2D4C2B] bg-[#E9EFE4]/70"
                        : "border-[#E5DAC4] bg-[#F7F1E3]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentId === method.id}
                      onChange={() => setPaymentId(method.id)}
                      className="mt-1 accent-[#2D4C2B]"
                    />
                    <div className="text-xs">
                      <p className="font-extrabold text-[#243B23]">{method.title}</p>
                      <p className="mt-1 text-[#5A6856]">{method.desc}</p>
                    </div>
                  </label>
                ))}
              </div>

              {error && (
                <p className="mt-4 rounded-xl bg-[#8E1F40]/10 px-4 py-2.5 text-xs font-bold text-[#8E1F40]">
                  {error}
                </p>
              )}
            </section>
          </div>

          {/* Left Sticky Order Summary */}
          <aside className="lg:col-span-4">
            <div className="padma-card sticky top-24 rounded-[24px] p-5 sm:p-6">
              <h2 className="border-b border-[#EAE0CB] pb-3 text-base font-extrabold text-[#243B23]">
                خلاصه سفارش شما
              </h2>

              <ul className="mt-4 max-h-60 space-y-3 overflow-y-auto padma-scroll pl-1">
                {cart.map((item) => {
                  const p = getProduct(item.productId);
                  if (!p) return null;
                  return (
                    <li key={item.productId} className="flex items-center gap-3 text-xs">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#E5DAC4] bg-[#F3EBD8]">
                        <Image src={p.image} alt={p.name} fill sizes="48px" className="object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-bold text-[#243B23]">{p.name}</p>
                        <p className="text-[11px] text-[#6B7866]">
                          تعداد: {toPersianDigits(item.quantity)}
                        </p>
                      </div>
                      <span className="shrink-0 font-bold text-[#2D4C2B]">
                        {formatToman(p.price * item.quantity, false)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <dl className="mt-5 space-y-2.5 border-t border-[#EAE0CB] pt-4 text-xs">
                <div className="flex justify-between text-[#4D5D4B]">
                  <dt>جمع کل کالاها</dt>
                  <dd className="font-bold text-[#243B23]">{formatToman(cartSubtotal)}</dd>
                </div>
                {couponDiscountTotal > 0 && (
                  <div className="flex justify-between text-[#2D6A2E]">
                    <dt>تخفیف کد</dt>
                    <dd className="inline-flex items-center gap-1 font-bold">
                      <span>{formatToman(couponDiscountTotal)}</span>
                      <span aria-hidden="true">−</span>
                    </dd>
                  </div>
                )}
                <div className="flex justify-between text-[#4D5D4B]">
                  <dt>هزینه ارسال</dt>
                  <dd className="font-bold text-[#243B23]">
                    {shippingCost + selectedDelivery.extraCost === 0
                      ? "رایگان"
                      : formatToman(shippingCost + selectedDelivery.extraCost)}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex items-center justify-between border-t border-[#EAE0CB] pt-4">
                <span className="text-sm font-extrabold text-[#243B23]">مبلغ قابل پرداخت</span>
                <span className="text-xl font-black text-[#8E1F40]">
                  {formatToman(payableTotal)}
                </span>
              </div>

              <button
                type="submit"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#8E1F40] py-3.5 text-sm font-extrabold text-[#FBF7EE] shadow-md transition hover:bg-[#711632]"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>ثبت نهایی سفارش (نسخه نمایشی)</span>
              </button>

              <p className="mt-3 text-center text-[11px] leading-5 text-[#6E7A69]">
                این فرآیند به صورت آزمایشی پیاده‌سازی شده و آماده اتصال به درگاه پرداخت واقعی است.
              </p>
            </div>
          </aside>
        </form>
      )}
    </div>
  );
}
