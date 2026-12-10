import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProductCatalogClient } from "@/components/shop/ProductCatalogClient";

export const metadata: Metadata = {
  title: "محصولات طبیعی و گیاهی",
  description:
    "مشاهده و خرید آنلاین محصولات مراقبت پوست و مو، گلاب طبیعی، روغن‌های گیاهی، دمنوش‌ها و مکمل‌های گیاهی پادما با فیلتر پیشرفته.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1280px] px-4 py-16 text-center text-sm text-[#5A6756]">
          در حال بارگذاری کاتالوگ محصولات پادما...
        </div>
      }
    >
      <ProductCatalogClient />
    </Suspense>
  );
}
