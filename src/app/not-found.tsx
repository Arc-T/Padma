import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PadmaLogo } from "@/components/brand/PadmaLogo";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
      <PadmaLogo variant="medallion-only" size="lg" />
      <p className="mt-5 text-5xl font-black text-[#8E1F40]">۴۰۴</p>
      <h1 className="mt-3 text-xl font-extrabold text-[#243B23]">صفحه مورد نظر یافت نشد</h1>
      <p className="mt-2 text-xs leading-6 text-[#5B6958]">
        نشانی واردشده ممکن است تغییر کرده باشد یا دیگر در دسترس نباشد. می‌توانید به صفحه اصلی یا فروشگاه محصولات طبیعی پادما بازگردید.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#2D4C2B] px-6 py-2.5 text-xs font-bold text-[#FBF7EE]"
        >
          <span>بازگشت به صفحه اصلی</span>
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-full border border-[#DFD2B8] bg-[#FBF7EE] px-6 py-2.5 text-xs font-bold text-[#243B23]"
        >
          <span>مشاهده محصولات</span>
        </Link>
      </div>
    </div>
  );
}
