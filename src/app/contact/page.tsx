"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { LotusDivider, SectionRosette } from "@/components/brand/Ornaments";

const FAQ_ITEMS = [
  {
    q: "چگونه محصول متناسب با نوع پوست خود را انتخاب کنم؟",
    a: "در صفحه فروشگاه می‌توانید از فیلتر «نوع پوست» (خشک، چرب، حساس و همه انواع پوست) استفاده کنید یا از طریق فرم همین صفحه از کارشناسان پادما مشاوره بگیرید.",
  },
  {
    q: "زمان و شرایط ارسال سفارش‌ها به چه صورت است؟",
    a: "سفارش‌های تهران طی ۱ تا ۲ روز کاری و سفارش‌های سایر شهرها طی ۲ تا ۴ روز کاری با بسته‌بندی ایمن ارسال می‌شوند. برای خریدهای بالای ۱٬۵۰۰٬۰۰۰ تومان ارسال رایگان است.",
  },
  {
    q: "آیا محصولات گیاهی پادما جایگزین درمان پزشکی هستند؟",
    a: "خیر. محصولات پادما با هدف مراقبت طبیعی روزانه و همراهی با سبک زندگی سالم ارائه می‌شوند. در بخش توضیحات هر محصول گیاهی، کاربردهای سنتی از شواهد علمی تفکیک شده‌اند.",
  },
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("مشاوره انتخاب محصول");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("لطفاً نام، ایمیل و متن پیام خود را وارد کنید.");
      return;
    }
    setError("");
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="pb-14">
      <section className="border-b border-[#E3D7BF] bg-[#F4ECD9] py-10 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <h1 className="text-3xl font-black text-[#2D4C2B] sm:text-4xl">تماس با پادما</h1>
          <p className="mt-2 text-sm text-[#536250]">
            تیم پشتیبانی و مشاوره طبیعی پادما با اشتیاق پاسخگوی پرسش‌ها و پیشنهادهای شماست.
          </p>
          <div className="mt-3 flex justify-center">
            <LotusDivider className="h-6 w-48" />
          </div>
        </div>
      </section>

      <div className="mx-auto mt-9 max-w-[1240px] px-4 lg:px-8">
        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Phone, title: "تلفن پشتیبانی", value: "۰۲۱-۱۳۴۴۵۶۷۸", ltr: true },
            { icon: Mail, title: "ایمیل رسمی", value: "info@padma.ir", ltr: true },
            { icon: MapPin, title: "نشانی دفتر پادما", value: "تهران، خیابان گل‌ها، پلاک ۱۳", ltr: false },
            { icon: Clock, title: "ساعات پاسخگویی", value: "شنبه تا پنج‌شنبه، ۹ تا ۱۸", ltr: false },
          ].map(({ icon: Icon, title, value, ltr }) => (
            <div key={title} className="padma-card flex items-center gap-3.5 rounded-2xl p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E6EAD8] text-[#2D4C2B]">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold text-[#657260]">{title}</p>
                <p
                  dir={ltr ? "ltr" : "rtl"}
                  className="mt-1 text-sm font-extrabold text-[#243B23] text-right"
                >
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Form & Stylized Location Card */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="padma-card rounded-[26px] p-6 sm:p-8 lg:col-span-7">
            <div className="mb-5 flex items-center gap-2">
              <SectionRosette className="h-5 w-5" />
              <h2 className="text-lg font-extrabold text-[#243B23]">ارسال پیام مستقیم</h2>
            </div>

            {submitted ? (
              <div className="rounded-2xl border border-[#B9CBB3] bg-[#E8EFE5] p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#2D4C2B]" />
                <p className="mt-3 text-sm font-extrabold text-[#243B23]">
                  پیام شما با موفقیت ثبت شد!
                </p>
                <p className="mt-1 text-xs text-[#4C5C49]">
                  همکاران ما در اسرع وقت پاسخ شما را به ایمیلتان ارسال خواهند کرد.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 rounded-full bg-[#2D4C2B] px-5 py-2 text-xs font-bold text-[#FBF7EE]"
                >
                  ارسال پیام جدید
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#3D4E3B]">
                      نام و نام خانوادگی *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="نام شما"
                      className="w-full rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] px-3.5 py-2.5 text-xs text-[#243B23] outline-none focus:border-[#2D4C2B]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#3D4E3B]">
                      نشانی ایمیل *
                    </label>
                    <input
                      type="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] px-3.5 py-2.5 text-left text-xs text-[#243B23] outline-none focus:border-[#2D4C2B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#3D4E3B]">موضوع پیام</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] px-3.5 py-2.5 text-xs font-semibold text-[#243B23] outline-none focus:border-[#2D4C2B]"
                  >
                    <option value="مشاوره انتخاب محصول">مشاوره انتخاب محصول</option>
                    <option value="پیگیری سفارش">پیگیری سفارش</option>
                    <option value="همکاری و فروش عمده">همکاری و فروش عمده</option>
                    <option value="پیشنهاد و انتقاد">پیشنهاد و انتقاد</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#3D4E3B]">
                    متن پیام *
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="پیام یا پرسش خود را بنویسید..."
                    className="w-full rounded-xl border border-[#DFD2B8] bg-[#F5EEDD] px-3.5 py-2.5 text-xs text-[#243B23] outline-none focus:border-[#2D4C2B]"
                  />
                </div>

                {error && <p className="text-xs font-bold text-[#8E1F40]">{error}</p>}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#8E1F40] px-7 py-3 text-xs font-extrabold text-[#FBF7EE] shadow-md transition hover:bg-[#711632]"
                >
                  <Send className="h-4 w-4" />
                  <span>ارسال پیام</span>
                </button>
              </form>
            )}
          </div>

          {/* Stylized Location Map Card */}
          <div className="padma-card flex flex-col justify-between overflow-hidden rounded-[26px] p-6 lg:col-span-5">
            <div>
              <h2 className="text-lg font-extrabold text-[#243B23]">نشانی و موقعیت روی نقشه</h2>
              <p className="mt-2 text-xs leading-6 text-[#556452]">
                تهران، خیابان گل‌ها، پلاک ۱۳ — مراجعه حضوری با هماهنگی قبلی از طریق تلفن پشتیبانی امکان‌پذیر است.
              </p>
            </div>

            <div className="relative mt-5 aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[#DFD2B8] bg-[#EFE6D2]">
              <Image
                src="/images/persian-architecture.jpg"
                alt="موقعیت مکانی دفتر پادما"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#243B23]/75 via-[#243B23]/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#FBF7EE] bg-[#8E1F40] text-[#FBF7EE] shadow-xl">
                  <MapPin className="h-6 w-6" />
                </span>
                <span className="mt-2 rounded-full bg-[#FBF7EE]/95 px-4 py-1 text-xs font-extrabold text-[#243B23] shadow">
                  خانه گیاه‌شناسی پادما • تهران
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <section id="faq" className="mt-10 padma-card rounded-[26px] p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-2">
            <SectionRosette className="h-5 w-5" />
            <h2 className="text-lg font-extrabold text-[#243B23]">پرسش‌های متداول</h2>
          </div>

          <div className="divide-y divide-[#EAE0CB]">
            {FAQ_ITEMS.map((item, idx) => (
              <div key={item.q} className="py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="flex w-full items-center justify-between gap-3 text-right text-sm font-extrabold text-[#243B23]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#2D4C2B] transition-transform ${
                      openFaq === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <p className="mt-2.5 text-xs leading-7 text-[#4E5E4C]">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
