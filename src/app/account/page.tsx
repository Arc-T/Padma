"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Home,
  User,
  ShoppingBag,
  Heart,
  MapPin,
  Star,
  Ticket,
  Headphones,
  LogOut,
  Mail,
  Phone,
  Pencil,
  Eye,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Plus,
  Trash2,
  Copy,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { DEMO_DISCOUNT_CODES, DemoOrder } from "@/data/account";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { NewsletterStrip } from "@/components/layout/NewsletterStrip";
import { PadmaLogo } from "@/components/brand/PadmaLogo";
import { FloralCornerOrnament } from "@/components/brand/Ornaments";
import { formatToman, toPersianDigits } from "@/lib/persian";

type AccountTab =
  | "overview"
  | "orders"
  | "wishlist"
  | "addresses"
  | "reviews"
  | "coupons"
  | "support";

const SIDEBAR_ITEMS: { id: AccountTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "اطلاعات حساب کاربری", icon: User },
  { id: "orders", label: "سفارش‌های من", icon: ShoppingBag },
  { id: "wishlist", label: "علاقه‌مندی‌ها", icon: Heart },
  { id: "addresses", label: "آدرس‌های من", icon: MapPin },
  { id: "reviews", label: "نظرات من", icon: Star },
  { id: "coupons", label: "کدهای تخفیف", icon: Ticket },
  { id: "support", label: "پشتیبانی و سوالات متداول", icon: Headphones },
];

export default function AccountPage() {
  const {
    userProfile,
    orders,
    wishlist,
    addresses,
    addAddress,
    removeAddress,
    updateProfile,
    showToast,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AccountTab>("overview");
  const [selectedOrder, setSelectedOrder] = useState<DemoOrder | null>(null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [nameInput, setNameInput] = useState(userProfile.name);
  const [phoneInput, setPhoneInput] = useState(userProfile.phone);

  // Add address modal state
  const [addingAddress, setAddingAddress] = useState(false);
  const [addrTitle, setAddrTitle] = useState("");
  const [addrCity, setAddrCity] = useState("تهران");
  const [addrFull, setAddrFull] = useState("");

  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    updateProfile({ name: nameInput.trim() || userProfile.name, phone: phoneInput.trim() || userProfile.phone });
    setEditingProfile(false);
  }

  function handleSaveAddress(e: React.FormEvent) {
    e.preventDefault();
    if (!addrTitle.trim() || !addrFull.trim()) return;
    addAddress({
      title: addrTitle.trim(),
      recipient: userProfile.name,
      phone: userProfile.phone,
      city: addrCity.trim() || "تهران",
      fullAddress: addrFull.trim(),
      postalCode: "۱۴۱۵۵-۰۰۰۰",
    });
    setAddrTitle("");
    setAddrFull("");
    setAddingAddress(false);
  }

  function copyCoupon(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    showToast(`کد تخفیف ${code} کپی شد.`, "success");
  }

  return (
    <div className="flex flex-col">
      {/* Account Hero Banner matching Image 4 */}
      <section className="relative overflow-hidden border-b border-[#E3D7BF] bg-[#F4ECD9]">
        <FloralCornerOrnament
          variant="soft-parchment"
          className="pointer-events-none absolute -bottom-6 -left-6 h-40 w-40 opacity-85"
        />
        <FloralCornerOrnament
          variant="soft-parchment"
          flipX
          className="pointer-events-none absolute -bottom-8 -right-8 h-36 w-36 opacity-55"
        />

        <div className="relative z-10 mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-4 px-4 py-8 lg:px-8">
          <div className="flex items-center gap-5">
            <div className="hidden sm:block">
              <PadmaLogo variant="medallion-only" size="lg" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-[#2D4C2B] sm:text-3xl">
                سلام، خوش آمدید
              </h1>
              <p className="mt-1 text-sm font-medium text-[#556452]">
                به حساب کاربری پادما • <span className="text-xs text-[#8E1F40]">(حساب آزمایشی نمایشی)</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Dashboard Grid matching Image 4 */}
      <div className="mx-auto my-8 w-full max-w-[1260px] px-4 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Right Sidebar («پیشخوان کاربری») */}
          <aside className="lg:col-span-3">
            <div className="padma-card relative overflow-hidden rounded-[24px]">
              {/* Deep forest green header matching Image 4 */}
              <div className="padma-forest-surface flex items-center gap-2.5 px-5 py-4 text-[#FBF7EE]">
                <Home className="h-5 w-5 text-[#E5C67A]" />
                <span className="text-sm font-extrabold">پیشخوان کاربری</span>
              </div>

              <nav aria-label="منوی حساب کاربری" className="p-2.5 space-y-1">
                {SIDEBAR_ITEMS.map(({ id, label, icon: Icon }) => {
                  const active = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveTab(id)}
                      className={`relative flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-right text-[13px] font-bold transition ${
                        active
                          ? "bg-[#E9ECE0] text-[#243B23]"
                          : "text-[#475745] hover:bg-[#F3EBD8]"
                      }`}
                    >
                      {active && (
                        <span className="absolute right-0 top-2 bottom-2 w-1 rounded-l-full bg-[#8E1F40]" />
                      )}
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          active ? "text-[#2D4C2B]" : "text-[#6D7B69]"
                        }`}
                      />
                      <span>{label}</span>
                    </button>
                  );
                })}

                <div className="my-2 border-t border-[#EAE0CB]" />
                <button
                  type="button"
                  onClick={() => showToast("شما در حالت حساب آزمایشی پادما هستید.", "info")}
                  className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-right text-[13px] font-bold text-[#8E1F40] transition hover:bg-[#8E1F40]/10"
                >
                  <LogOut className="h-4 w-4 shrink-0" />
                  <span>خروج از حساب</span>
                </button>
              </nav>

              {/* Subtle ornamental footer flourish matching Image 4 */}
              <div className="flex justify-center pb-2 opacity-60">
                <FloralCornerOrnament variant="soft-parchment" className="h-16 w-24" />
              </div>
            </div>
          </aside>

          {/* Left Main Content */}
          <div className="space-y-6 lg:col-span-9">
            {activeTab === "overview" && (
              <>
                {/* 1. User Profile & Stats Card matching Image 4 */}
                <section className="padma-card rounded-[24px] p-5 sm:p-6">
                  <div className="mb-5 flex items-center justify-between border-b border-[#EAE0CB] pb-3">
                    <div className="flex items-center gap-2">
                      <User className="h-5 w-5 text-[#2D4C2B]" />
                      <h2 className="text-base font-extrabold text-[#243B23]">اطلاعات کاربری</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingProfile((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD2B8] bg-[#F5EEDD] px-3.5 py-1.5 text-xs font-bold text-[#2D4C2B] hover:border-[#2D4C2B]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>{editingProfile ? "انصراف" : "ویرایش اطلاعات"}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-12 items-center">
                    {/* Right 3 Stats Tiles */}
                    <div className="space-y-2.5 md:col-span-6">
                      <div className="flex items-center justify-between rounded-2xl border border-[#ECE2CE] bg-[#F6EFE0] px-4 py-3">
                        <div className="flex items-center gap-2.5 text-xs font-bold text-[#3D4E3B]">
                          <ShoppingBag className="h-4 w-4 text-[#2D4C2B]" />
                          <span>تعداد سفارش‌ها</span>
                        </div>
                        <span className="text-base font-black text-[#243B23]">
                          {toPersianDigits(orders.length)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between rounded-2xl border border-[#ECE2CE] bg-[#F6EFE0] px-4 py-3">
                        <div className="flex items-center gap-2.5 text-xs font-bold text-[#3D4E3B]">
                          <Heart className="h-4 w-4 text-[#8E1F40]" />
                          <span>محصولات مورد علاقه</span>
                        </div>
                        <span className="text-base font-black text-[#243B23]">
                          {toPersianDigits(wishlist.length)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between rounded-2xl border border-[#ECE2CE] bg-[#F6EFE0] px-4 py-3">
                        <div className="flex items-center gap-2.5 text-xs font-bold text-[#3D4E3B]">
                          <Star className="h-4 w-4 fill-[#E3A62A] text-[#E3A62A]" />
                          <span>امتیاز وفاداری</span>
                        </div>
                        <span className="text-sm font-black text-[#243B23]">
                          {toPersianDigits(userProfile.loyaltyPoints)} امتیاز
                        </span>
                      </div>
                    </div>

                    {/* Left Profile Details + Circular Avatar */}
                    <div className="flex flex-col-reverse items-center justify-between gap-5 sm:flex-row md:col-span-6 md:border-r md:border-[#EAE0CB] md:pr-6">
                      {editingProfile ? (
                        <form onSubmit={handleSaveProfile} className="flex-1 w-full space-y-2.5">
                          <input
                            type="text"
                            value={nameInput}
                            onChange={(e) => setNameInput(e.target.value)}
                            className="w-full rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] px-3 py-2 text-xs text-[#243B23]"
                          />
                          <input
                            type="text"
                            dir="ltr"
                            value={phoneInput}
                            onChange={(e) => setPhoneInput(e.target.value)}
                            className="w-full rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] px-3 py-2 text-left text-xs text-[#243B23]"
                          />
                          <button
                            type="submit"
                            className="rounded-xl bg-[#2D4C2B] px-4 py-2 text-xs font-bold text-[#FBF7EE]"
                          >
                            ذخیره تغییرات
                          </button>
                        </form>
                      ) : (
                        <div className="space-y-2 text-center sm:text-right">
                          <h3 className="text-lg font-black text-[#243B23]">{userProfile.name}</h3>
                          <p className="flex items-center justify-center gap-2 text-xs text-[#5B6958] sm:justify-start">
                            <Mail className="h-3.5 w-3.5 text-[#2D4C2B]" />
                            <span dir="ltr">{userProfile.email}</span>
                          </p>
                          <p className="flex items-center justify-center gap-2 text-xs text-[#5B6958] sm:justify-start">
                            <Phone className="h-3.5 w-3.5 text-[#2D4C2B]" />
                            <span dir="ltr">{userProfile.phone}</span>
                          </p>
                        </div>
                      )}

                      <div className="flex flex-col items-center gap-2">
                        <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-[#EFE5CE] shadow-md">
                          <Image
                            src={userProfile.avatar}
                            alt={userProfile.name}
                            fill
                            sizes="96px"
                            className="object-cover object-left"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => setEditingProfile(true)}
                          className="rounded-full border border-[#D8CBB0] bg-[#EFE7D4] px-3 py-1 text-[11px] font-bold text-[#2D4C2B] hover:bg-[#E4DAC3]"
                        >
                          تغییر تصویر
                        </button>
                      </div>
                    </div>
                  </div>
                </section>

                {/* 2. Recent Orders Card matching Image 4 */}
                <section className="padma-card overflow-hidden rounded-[24px] p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="h-5 w-5 text-[#2D4C2B]" />
                      <h2 className="text-base font-extrabold text-[#243B23]">آخرین سفارش‌ها</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab("orders")}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#8E1F40] hover:underline"
                    >
                      <span>مشاهده همه سفارش‌ها</span>
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[580px] text-right text-xs">
                      <thead>
                        <tr className="border-b border-[#E5DAC4] bg-[#F4ECD9] text-[#455543]">
                          <th className="rounded-r-xl px-3 py-2.5 font-extrabold">محصول</th>
                          <th className="px-3 py-2.5 font-extrabold">شماره سفارش</th>
                          <th className="px-3 py-2.5 font-extrabold">تاریخ سفارش</th>
                          <th className="px-3 py-2.5 font-extrabold">وضعیت</th>
                          <th className="px-3 py-2.5 font-extrabold">مبلغ کل</th>
                          <th className="rounded-l-xl px-3 py-2.5 text-center font-extrabold">عملیات</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ECE2CE]">
                        {orders.slice(0, 3).map((ord) => (
                          <tr key={ord.id} className="hover:bg-[#F7F1E3]/60">
                            <td className="px-3 py-3">
                              <div className="relative h-11 w-14 overflow-hidden rounded-xl border border-[#E5DAC4] bg-[#F3EBD8]">
                                <Image
                                  src={ord.thumbnail}
                                  alt={ord.id}
                                  fill
                                  sizes="56px"
                                  className="object-cover"
                                />
                              </div>
                            </td>
                            <td className="px-3 py-3 font-extrabold text-[#243B23]">{ord.id}</td>
                            <td className="px-3 py-3 text-[#5A6756]">{ord.date}</td>
                            <td className="px-3 py-3">
                              <span
                                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold ${
                                  ord.status === "delivered"
                                    ? "bg-[#DFF0D8] text-[#2D6A2E]"
                                    : "bg-[#DDEBF8] text-[#275A8F]"
                                }`}
                              >
                                {ord.status === "delivered" ? (
                                  <CheckCircle2 className="h-3 w-3" />
                                ) : (
                                  <Loader2 className="h-3 w-3" />
                                )}
                                <span>{ord.statusLabel}</span>
                              </span>
                            </td>
                            <td className="px-3 py-3 font-extrabold text-[#243B23]">
                              {formatToman(ord.total)}
                            </td>
                            <td className="px-3 py-3 text-center">
                              <button
                                type="button"
                                onClick={() => setSelectedOrder(ord)}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#8E1F40] px-3.5 py-1.5 text-[11px] font-bold text-[#FBF7EE] transition hover:bg-[#711632]"
                              >
                                <Eye className="h-3.5 w-3.5" />
                                <span>مشاهده جزئیات</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 3. Bottom 2-column Row: Addresses (with Persian Architecture watercolor) + Wishlist */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                  {/* Addresses */}
                  <section className="padma-card rounded-[24px] p-5 md:col-span-6">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-[#2D4C2B]" />
                        <h2 className="text-base font-extrabold text-[#243B23]">آدرس‌های من</h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab("addresses")}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#8E1F40] hover:underline"
                      >
                        <span>مدیریت آدرس‌ها</span>
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {addresses[0] && (
                      <div className="relative overflow-hidden rounded-2xl border border-[#E5DAC4] bg-[#F5EEDD] p-4 min-h-[148px] flex items-center">
                        <Image
                          src="/images/persian-architecture.jpg"
                          alt="عمارت باغ ایرانی"
                          fill
                          sizes="360px"
                          className="object-cover object-left opacity-40"
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(270deg, rgba(246,239,224,0.96) 0%, rgba(246,239,224,0.88) 55%, rgba(246,239,224,0.15) 100%)",
                          }}
                        />
                        <div className="relative z-10 max-w-[72%]">
                          <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#243B23]">
                            <Home className="h-3.5 w-3.5 text-[#2D4C2B]" />
                            <span>{addresses[0].title}</span>
                          </p>
                          <p className="mt-1.5 text-xs leading-6 text-[#4A5947]">
                            {addresses[0].fullAddress}
                          </p>
                          <button
                            type="button"
                            onClick={() => setActiveTab("addresses")}
                            className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#D4C6AA] bg-[#FBF7EE] px-3.5 py-1.5 text-[11px] font-bold text-[#2D4C2B] shadow-sm hover:border-[#2D4C2B]"
                          >
                            <Pencil className="h-3 w-3" />
                            <span>ویرایش آدرس</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </section>

                  {/* Wishlist Preview */}
                  <section className="padma-card rounded-[24px] p-5 md:col-span-6">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Heart className="h-5 w-5 text-[#8E1F40]" />
                        <h2 className="text-base font-extrabold text-[#243B23]">
                          محصولات مورد علاقه
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab("wishlist")}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#8E1F40] hover:underline"
                      >
                        <span>مشاهده همه</span>
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {wishlistProducts.length === 0 ? (
                      <p className="rounded-2xl bg-[#F5EEDD] p-5 text-center text-xs text-[#64715F]">
                        هنوز محصولی به لیست علاقه‌مندی‌ها اضافه نکرده‌اید.
                      </p>
                    ) : (
                      <div className="grid grid-cols-3 gap-2.5">
                        {wishlistProducts.slice(0, 3).map((item) => (
                          <Link
                            key={item.id}
                            href={`/products/${item.slug}`}
                            className="group rounded-2xl border border-[#E5DAC4] bg-[#F7F1E3] p-2 text-center transition hover:border-[#2D4C2B]"
                          >
                            <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#F3EBD8]">
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                sizes="120px"
                                className="object-cover transition group-hover:scale-105"
                              />
                            </div>
                            <p className="mt-2 line-clamp-1 text-[11px] font-bold text-[#243B23]">
                              {item.name}
                            </p>
                          </Link>
                        ))}
                      </div>
                    )}
                  </section>
                </div>
              </>
            )}

            {activeTab === "orders" && (
              <section className="padma-card rounded-[24px] p-6">
                <h2 className="mb-4 text-lg font-extrabold text-[#243B23]">همه سفارش‌های من</h2>
                <div className="space-y-3.5">
                  {orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E5DAC4] bg-[#F6EFE0] p-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="relative h-14 w-14 overflow-hidden rounded-xl border border-[#E5DAC4]">
                          <Image src={ord.thumbnail} alt={ord.id} fill sizes="56px" className="object-cover" />
                        </div>
                        <div className="text-xs">
                          <p className="font-extrabold text-[#243B23]">
                            سفارش {ord.id} — {ord.date}
                          </p>
                          <p className="mt-1 text-[#5A6756]">{ord.itemsSummary}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-black text-[#8E1F40]">
                          {formatToman(ord.total)}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(ord)}
                          className="rounded-full bg-[#2D4C2B] px-4 py-2 text-xs font-bold text-[#FBF7EE]"
                        >
                          جزئیات
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {activeTab === "wishlist" && (
              <section className="padma-card rounded-[24px] p-6">
                <h2 className="mb-5 text-lg font-extrabold text-[#243B23]">
                  محصولات مورد علاقه ({toPersianDigits(wishlistProducts.length)})
                </h2>
                {wishlistProducts.length === 0 ? (
                  <p className="text-xs text-[#64715F]">لیست علاقه‌مندی‌ها خالی است.</p>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {wishlistProducts.map((p) => (
                      <ProductCard key={p.id} product={p} variant="catalog" />
                    ))}
                  </div>
                )}
              </section>
            )}

            {activeTab === "addresses" && (
              <section className="padma-card rounded-[24px] p-6">
                <div className="mb-5 flex items-center justify-between">
                  <h2 className="text-lg font-extrabold text-[#243B23]">آدرس‌های من</h2>
                  <button
                    type="button"
                    onClick={() => setAddingAddress((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#2D4C2B] px-4 py-2 text-xs font-bold text-[#FBF7EE]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>افزودن آدرس جدید</span>
                  </button>
                </div>

                {addingAddress && (
                  <form
                    onSubmit={handleSaveAddress}
                    className="mb-5 grid grid-cols-1 gap-3 rounded-2xl border border-[#DFD2B8] bg-[#F5EEDD] p-4 sm:grid-cols-2"
                  >
                    <input
                      type="text"
                      required
                      value={addrTitle}
                      onChange={(e) => setAddrTitle(e.target.value)}
                      placeholder="عنوان آدرس (مثال: محل کار)"
                      className="rounded-xl border border-[#DFD2B8] bg-[#FBF7EE] px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={addrCity}
                      onChange={(e) => setAddrCity(e.target.value)}
                      placeholder="شهر"
                      className="rounded-xl border border-[#DFD2B8] bg-[#FBF7EE] px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      required
                      value={addrFull}
                      onChange={(e) => setAddrFull(e.target.value)}
                      placeholder="نشانی کامل پستی"
                      className="sm:col-span-2 rounded-xl border border-[#DFD2B8] bg-[#FBF7EE] px-3 py-2 text-xs"
                    />
                    <button
                      type="submit"
                      className="w-fit rounded-xl bg-[#8E1F40] px-5 py-2 text-xs font-bold text-[#FBF7EE]"
                    >
                      ذخیره آدرس
                    </button>
                  </form>
                )}

                <div className="space-y-3">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="flex items-start justify-between gap-4 rounded-2xl border border-[#E5DAC4] bg-[#F6EFE0] p-4"
                    >
                      <div className="text-xs">
                        <p className="font-extrabold text-[#243B23]">{addr.title}</p>
                        <p className="mt-1 text-[#4E5E4C]">{addr.fullAddress}</p>
                        <p className="mt-1 text-[#707C6B]">
                          گیرنده: {addr.recipient} • {addr.phone}
                        </p>
                      </div>
                      {addresses.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeAddress(addr.id)}
                          aria-label="حذف آدرس"
                          className="text-[#8E1F40] hover:opacity-75"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {activeTab === "coupons" && (
              <section className="padma-card rounded-[24px] p-6">
                <h2 className="mb-4 text-lg font-extrabold text-[#243B23]">کدهای تخفیف فعال</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {DEMO_DISCOUNT_CODES.map((c) => (
                    <div
                      key={c.code}
                      className="flex items-center justify-between rounded-2xl border border-dashed border-[#C7A055] bg-[#F6EFE0] p-4"
                    >
                      <div className="text-xs">
                        <p className="font-extrabold text-[#243B23]">{c.title}</p>
                        <p className="mt-1 text-[#5E6C5B]">
                          حداقل خرید: {formatToman(c.minOrder)} • اعتبار تا {c.expiry}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyCoupon(c.code)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#2D4C2B] px-3 py-2 text-xs font-bold text-[#FBF7EE]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span dir="ltr">{c.code}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {activeTab === "reviews" && (
              <section className="padma-card rounded-[24px] p-6">
                <h2 className="mb-3 text-lg font-extrabold text-[#243B23]">نظرات من</h2>
                <p className="text-xs leading-7 text-[#5A6756]">
                  می‌توانید در صفحه هر محصول، تجربه خود از استفاده آن را بنویسید تا راهنمای سایر همراهان پادما باشد.
                </p>
                <Link
                  href="/products"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#8E1F40] hover:underline"
                >
                  <span>مشاهده محصولات برای ثبت نظر</span>
                  <ArrowLeft className="h-3.5 w-3.5" />
                </Link>
              </section>
            )}

            {activeTab === "support" && (
              <section className="padma-card rounded-[24px] p-6">
                <h2 className="mb-3 text-lg font-extrabold text-[#243B23]">
                  پشتیبانی و راهنمایی تخصصی
                </h2>
                <p className="text-xs leading-7 text-[#4E5E4C]">
                  تیم مشاوره پادما همه‌روزه از شنبه تا پنج‌شنبه ساعت ۹ تا ۱۸ آماده پاسخگویی به پرسش‌های شما درباره انتخاب محصولات متناسب با نوع پوست و نیاز روزانه است.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#2D4C2B] px-5 py-2.5 text-xs font-bold text-[#FBF7EE]"
                >
                  <span>ارسال پیام به پشتیبانی</span>
                  <ArrowLeft className="h-3.5 w-3.5" />
                </Link>
              </section>
            )}
          </div>
        </div>
      </div>

      {/* Newsletter Strip right above Footer matching Image 4 */}
      <NewsletterStrip />

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#182B17]/70 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-[#DFD2B8] bg-[#FBF7EE] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#EAE0CB] pb-3">
              <h3 className="text-base font-extrabold text-[#243B23]">
                جزئیات سفارش {selectedOrder.id}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                aria-label="بستن"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F2E9D6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs leading-6">
              <p>
                <strong className="text-[#243B23]">تاریخ ثبت:</strong> {selectedOrder.date}
              </p>
              <p>
                <strong className="text-[#243B23]">وضعیت:</strong> {selectedOrder.statusLabel}
              </p>
              <p>
                <strong className="text-[#243B23]">اقلام:</strong> {selectedOrder.itemsSummary}
              </p>
              <p>
                <strong className="text-[#243B23]">نشانی ارسال:</strong>{" "}
                {selectedOrder.shippingAddress}
              </p>
              <p className="border-t border-[#EAE0CB] pt-3 text-sm font-black text-[#8E1F40]">
                مبلغ کل: {formatToman(selectedOrder.total)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
