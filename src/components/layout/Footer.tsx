import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Send, Globe, PlayCircle } from "lucide-react";
import { PadmaLogo } from "@/components/brand/PadmaLogo";
import { FloralCornerOrnament } from "@/components/brand/Ornaments";

export function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden bg-[#264224] text-[#E6ECDC]">
      {/* Subtle botanical vignette */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(124, 158, 106, 0.35), transparent 60%)",
        }}
      />

      {/* Signature Persian floral arabesque corners */}
      <FloralCornerOrnament
        variant="gold-dark"
        flipX
        className="pointer-events-none absolute bottom-0 right-0 h-36 w-36 opacity-85 sm:h-48 sm:w-48"
      />
      <FloralCornerOrnament
        variant="gold-dark"
        className="pointer-events-none absolute bottom-0 left-0 h-36 w-36 opacity-85 sm:h-48 sm:w-48"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 pt-12 pb-8 lg:px-8">
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-3 flex flex-col items-start">
            <PadmaLogo variant="dark-bg" size="lg" showTagline />
            <p className="mt-4 text-xs leading-6 text-[#CEDAC1]/90 max-w-xs">
              پادما با الهام از میراث گیاه‌شناسی ایران و استانداردهای مراقبت طبیعی امروز،
              منتخب خالص‌ترین محصولات زیبایی، روغن‌های گیاهی و دمنوش‌های اصیل را تقدیم شما می‌کند.
            </p>
          </div>

          {/* Column 2: Contact Info */}
          <div className="lg:col-span-3 lg:border-r lg:border-[#C7A055]/25 lg:pr-7">
            <h3 className="mb-4 text-sm font-bold text-[#F3E6C4]">تماس با پادما</h3>
            <ul className="space-y-3 text-[13px] text-[#DCE5D1]">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4B168]" />
                <span dir="ltr" className="font-medium">
                  ۰۲۱-۱۳۴۴۵۶۷۸
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4B168]" />
                <span>info@padma.ir</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4B168]" />
                <span>تهران، خیابان گل‌ها، پلاک ۱۳</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-sm font-bold text-[#F3E6C4]">لینک‌های سریع</h3>
            <ul className="space-y-2.5 text-[13px] text-[#DCE5D1]">
              <li>
                <Link href="/products" className="transition hover:text-[#F3E6C4]">
                  محصولات
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-[#F3E6C4]">
                  درباره پادما
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition hover:text-[#F3E6C4]">
                  دانشنامه و وبلاگ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[#F3E6C4]">
                  تماس با ما
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Customer Service */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-sm font-bold text-[#F3E6C4]">خدمات مشتریان</h3>
            <ul className="space-y-2.5 text-[13px] text-[#DCE5D1]">
              <li>
                <Link href="/contact#faq" className="transition hover:text-[#F3E6C4]">
                  پرسش‌های متداول
                </Link>
              </li>
              <li>
                <Link href="/about#quality" className="transition hover:text-[#F3E6C4]">
                  شرایط بازگشت کالا
                </Link>
              </li>
              <li>
                <Link href="/about#privacy" className="transition hover:text-[#F3E6C4]">
                  حریم خصوصی
                </Link>
              </li>
              <li>
                <Link href="/account" className="transition hover:text-[#F3E6C4]">
                  پیگیری سفارش‌ها
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Social & Payment */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-sm font-bold text-[#F3E6C4]">ما را دنبال کنید</h3>
            <div className="flex items-center gap-2.5">
              {[
                { label: "اینستاگرام پادما", Icon: Instagram },
                { label: "تلگرام پادما", Icon: Send },
                { label: "ویدیوهای آموزشی پادما", Icon: PlayCircle },
                { label: "وب‌سایت پادما", Icon: Globe },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#newsletter"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4B168]/40 bg-[#FBF7EE]/10 text-[#F3E6C4] transition hover:border-[#F3E6C4] hover:bg-[#8E1F40]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <p className="mt-4 rounded-xl border border-[#D4B168]/25 bg-[#1D351C]/60 px-3 py-2 text-[11px] leading-5 text-[#CAD8BC]">
              بستر آماده اتصال به درگاه پرداخت امن شاپرک و ارسال سراسری پستی (نسخه نمایشی).
            </p>
          </div>
        </div>

        {/* Bottom gold ornament divider */}
        <div className="mt-10 flex items-center gap-3">
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C7A055]/45 to-[#C7A055]/20" />
          <span className="h-2 w-2 rotate-45 border border-[#C7A055]/70 bg-[#264224]" />
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C7A055]/45 to-[#C7A055]/20" />
        </div>

        <p className="mt-4 text-center text-xs text-[#C6D5B8]">
          © تمامی حقوق مادی و معنوی متعلق به برند پادما است.
        </p>
      </div>
    </footer>
  );
}
