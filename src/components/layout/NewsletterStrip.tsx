"use client";

import React, { useState } from "react";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { FloralCornerOrnament } from "@/components/brand/Ornaments";

export function NewsletterStrip() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes("@") || !cleaned.includes(".")) {
      setError("لطفاً نشانی ایمیل معتبر وارد کنید.");
      return;
    }
    setError("");
    setSubmitted(true);
    setEmail("");
  }

  return (
    <section
      id="newsletter"
      aria-label="عضویت در خبرنامه پادما"
      className="relative overflow-hidden border-y border-[#E3D7BF] bg-[#F2E9D6]"
    >
      <FloralCornerOrnament
        variant="soft-parchment"
        flipX
        className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 opacity-70"
      />
      <FloralCornerOrnament
        variant="soft-parchment"
        className="pointer-events-none absolute -bottom-6 -left-6 h-32 w-32 opacity-70"
      />

      <div className="relative z-10 mx-auto flex max-w-[1120px] flex-col items-center justify-between gap-4 px-5 py-7 md:flex-row md:py-6">
        <div className="flex items-center gap-3 text-center md:text-right">
          <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#2D4C2B] text-[#FBF7EE] shadow-sm sm:inline-flex">
            <Mail className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-[#243B23] sm:text-[15px]">
              با عضویت در خبرنامه پادما، از جدیدترین محصولات و تخفیف‌ها باخبر شوید.
            </p>
            <p className="mt-0.5 text-xs text-[#64715F]">
              ارسال نکات مراقبت طبیعی و پیشنهادهای فصلی — بدون پیام‌های مزاحم.
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2D4C2B]/25 bg-[#E6EAD8] px-5 py-2.5 text-xs font-bold text-[#2D4C2B]">
            <CheckCircle2 className="h-4 w-4" />
            <span>عضویت شما در خبرنامه پادما با موفقیت ثبت شد.</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
            noValidate
          >
            <div className="flex-1">
              <input
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                placeholder="example@email.com"
                aria-label="ایمیل برای عضویت در خبرنامه"
                className="w-full rounded-full border border-[#D8CBB0] bg-[#FBF7EE] px-4 py-2.5 text-left text-xs text-[#243B23] placeholder:text-[#8E9588] outline-none focus:border-[#2D4C2B]"
              />
              {error && <p className="mt-1 pr-3 text-[11px] text-[#8E1F40]">{error}</p>}
            </div>
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#8E1F40] px-5 py-2.5 text-xs font-bold text-[#FBF7EE] shadow-sm transition hover:bg-[#711632]"
            >
              <Send className="h-3.5 w-3.5" />
              <span>عضویت در خبرنامه</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
