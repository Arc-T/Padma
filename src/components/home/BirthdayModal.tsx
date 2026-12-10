"use client";

import React, { useEffect, useState } from "react";
import { X, Sparkles, Heart, Gift } from "lucide-react";

const STORAGE_KEY = "padma_nevaya_birthday_seen_v1";

const PETALS = [
  { right: "8%", delay: "0s", duration: "6.8s", size: 16, color: "#F6B4C8" },
  { right: "22%", delay: "1.4s", duration: "7.6s", size: 12, color: "#FAD0DC" },
  { right: "38%", delay: "0.7s", duration: "6.4s", size: 14, color: "#EE95B2" },
  { right: "56%", delay: "2.1s", duration: "7.2s", size: 15, color: "#F8C2D2" },
  { right: "74%", delay: "0.4s", duration: "6.9s", size: 13, color: "#F2A2BC" },
  { right: "88%", delay: "1.8s", duration: "7.8s", size: 16, color: "#FAD4DF" },
];

export function BirthdayModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      // Ignore storage access restrictions
    }
    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 380);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") handleClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function handleClose() {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="nevaya-birthday-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Romantic blush-plum frosted backdrop */}
      <div
        onClick={handleClose}
        className="absolute inset-0 bg-[#3B1726]/55 backdrop-blur-[5px] transition-opacity"
      />

      {/* Modal Card */}
      <div className="animate-modal-bloom relative z-10 w-full max-w-[490px] overflow-hidden rounded-[32px] border-2 border-[#EFC0CF] bg-gradient-to-b from-[#FFF9FB] via-[#FDF1F5] to-[#FCF5EB] p-6 text-center shadow-[0_28px_70px_rgba(74,20,42,0.34)] sm:p-9">
        {/* Inner golden-rose hairline frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[24px] border border-[#DFB589]/55"
        />

        {/* Soft pastel radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-56 w-72 -translate-x-1/2 rounded-full bg-[#F9C6D7]/55 blur-3xl"
        />

        {/* Gently falling blush rose petals */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {PETALS.map((petal, idx) => (
            <svg
              key={idx}
              viewBox="0 0 24 24"
              className="animate-petal-float absolute -top-4"
              style={
                {
                  right: petal.right,
                  width: `${petal.size}px`,
                  height: `${petal.size}px`,
                  "--petal-delay": petal.delay,
                  "--petal-duration": petal.duration,
                } as React.CSSProperties
              }
            >
              <path
                d="M12 2C16.5 5 20 10.5 18 16.5C16.5 21 12 22 12 22C12 22 7.5 21 6 16.5C4 10.5 7.5 5 12 2Z"
                fill={petal.color}
                opacity="0.85"
              />
            </svg>
          ))}
        </div>

        {/* Floral Corner Flourishes */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -top-2 -right-2 h-24 w-24 opacity-80"
        >
          <path d="M112 8 C84 14 54 32 34 62" stroke="#D5A66F" strokeWidth="1.3" fill="none" />
          <circle cx="88" cy="24" r="11" fill="#F6B6CA" opacity="0.7" />
          <circle cx="72" cy="36" r="8" fill="#E688A7" opacity="0.65" />
          <circle cx="98" cy="40" r="6" fill="#FAD5E1" opacity="0.85" />
          <path d="M58 46 C48 40 38 42 32 50 C42 54 52 54 58 46Z" fill="#8EAD82" opacity="0.6" />
          <circle cx="88" cy="24" r="3.5" fill="#E6BE73" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -bottom-2 -left-2 h-24 w-24 rotate-180 opacity-80"
        >
          <path d="M112 8 C84 14 54 32 34 62" stroke="#D5A66F" strokeWidth="1.3" fill="none" />
          <circle cx="88" cy="24" r="11" fill="#F6B6CA" opacity="0.7" />
          <circle cx="72" cy="36" r="8" fill="#E688A7" opacity="0.65" />
          <circle cx="98" cy="40" r="6" fill="#FAD5E1" opacity="0.85" />
          <path d="M58 46 C48 40 38 42 32 50 C42 54 52 54 58 46Z" fill="#8EAD82" opacity="0.6" />
          <circle cx="88" cy="24" r="3.5" fill="#E6BE73" />
        </svg>

        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="بستن پیام تبریک"
          className="absolute left-5 top-5 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-[#ECC3D0] bg-white/85 text-[#9C2B53] shadow-sm transition hover:bg-[#9C2B53] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Centerpiece Floral Ribbon Emblem */}
        <div className="relative z-10 mx-auto flex h-24 w-24 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#FAD3E0] via-[#FFF4F7] to-[#F7DFB3] shadow-inner" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#E5B4C4] bg-white/90 shadow-md">
            <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
              {/* Pink lotus / rose bloom */}
              <path d="M32 10 C37 19 37 31 32 38 C27 31 27 19 32 10Z" fill="#D45781" />
              <path d="M32 38 C21 34 15 26 14 17 C23 20 29 28 32 38Z" fill="#EA86A7" />
              <path d="M32 38 C43 34 49 26 50 17 C41 20 35 28 32 38Z" fill="#EA86A7" />
              <path d="M32 40 C22 41 14 38 10 31 C18 31 26 34 32 40Z" fill="#F5B4C9" />
              <path d="M32 40 C42 41 50 38 54 31 C46 31 38 34 32 40Z" fill="#F5B4C9" />
              {/* Sage leaves */}
              <path d="M32 43 C24 46 18 46 14 42 C20 40 27 40 32 43Z" fill="#7D9E72" />
              <path d="M32 43 C40 46 46 46 50 42 C44 40 37 40 32 43Z" fill="#7D9E72" />
              {/* Golden crown sparkles */}
              <circle cx="32" cy="6" r="2.2" fill="#D8A74A" />
              <circle cx="22" cy="11" r="1.5" fill="#E3B968" />
              <circle cx="42" cy="11" r="1.5" fill="#E3B968" />
              {/* Ribbon bow underneath */}
              <path d="M32 46 C27 45 23 48 24 52 C27 52 30 50 32 47Z" fill="#B83360" />
              <path d="M32 46 C37 45 41 48 40 52 C37 52 34 50 32 47Z" fill="#B83360" />
              <circle cx="32" cy="47" r="2.4" fill="#E4B865" />
            </svg>
          </div>
          <Sparkles className="animate-twinkle absolute -right-1 top-1 h-5 w-5 text-[#D8A74A]" />
          <Heart className="animate-twinkle absolute -left-1 bottom-2 h-4 w-4 fill-[#E26D94] text-[#E26D94]" />
        </div>

        {/* Gift Pill */}
        <div className="relative z-10 mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#F0C6D4] bg-white/85 px-3.5 py-1 text-[11px] font-bold text-[#A52B55] shadow-sm">
          <Gift className="h-3.5 w-3.5 text-[#D49E48]" />
          <span>هدیه‌ای ویژه برای تو</span>
        </div>

        {/* Main Persian Birthday Heading */}
        <h2
          id="nevaya-birthday-title"
          className="relative z-10 mt-4 text-3xl font-black leading-snug tracking-tight text-[#8E1F40] sm:text-[2.1rem]"
        >
          تولدت مبارک{" "}
          <span className="bg-gradient-to-l from-[#B42C5B] via-[#D65480] to-[#9A224B] bg-clip-text text-transparent">
            نوایا
          </span>{" "}
          جان!
        </h2>

        {/* Delicate Floral Divider */}
        <div className="relative z-10 my-3.5 flex items-center justify-center gap-2.5">
          <span className="h-px w-14 bg-gradient-to-l from-[#DFA9B9] to-transparent" />
          <Heart className="h-3.5 w-3.5 fill-[#DF6A91] text-[#DF6A91]" />
          <Sparkles className="h-3.5 w-3.5 text-[#D8A74A]" />
          <Heart className="h-3.5 w-3.5 fill-[#DF6A91] text-[#DF6A91]" />
          <span className="h-px w-14 bg-gradient-to-r from-[#DFA9B9] to-transparent" />
        </div>

        {/* Warm Persian Birthday Message */}
        <p className="relative z-10 mx-auto max-w-sm text-[13.5px] leading-8 font-medium text-[#5A3A47]">
          این هدیه کوچک با عشق و به یاد زیبایی، لطافت و مهربانی تو آماده شده است.
          آرزو می‌کنیم سال جدید زندگی‌ات سرشار از شکوفایی، آرامش، لبخندهای از ته‌دل و
          روزهایی به زیبایی شکوفه‌های بهاری باشد.
        </p>

        {/* CTA Button */}
        <div className="relative z-10 mt-6">
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#9D234D] via-[#BD3A67] to-[#962149] px-7 py-3 text-sm font-extrabold text-[#FFF9FB] shadow-[0_10px_24px_rgba(157,35,77,0.3)] transition hover:scale-[1.02] hover:shadow-[0_12px_28px_rgba(157,35,77,0.4)] active:scale-[0.98]"
          >
            <Sparkles className="h-4 w-4 text-[#FBE0A3]" />
            <span>ورود به دنیای پادما</span>
          </button>
        </div>
      </div>
    </div>
  );
}
