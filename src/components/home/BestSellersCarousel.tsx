"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";

export function BestSellersCarousel({ products }: { products: Product[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollByDirection(direction: "next" | "prev") {
    if (!trackRef.current) return;
    const distance = 280;
    // In RTL, scrolling left is negative scrollLeft
    trackRef.current.scrollBy({
      left: direction === "next" ? -distance : distance,
      behavior: "smooth",
    });
  }

  return (
    <div className="relative">
      {/* Right button (RTL previous) */}
      <button
        type="button"
        onClick={() => scrollByDirection("prev")}
        aria-label="محصول قبلی"
        className="absolute -right-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#DFD2B8] bg-[#FBF7EE] text-[#2D4C2B] shadow-md transition hover:border-[#2D4C2B] hover:bg-[#2D4C2B] hover:text-[#FBF7EE] md:flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Scrollable track */}
      <div
        ref={trackRef}
        className="padma-scroll flex gap-4 overflow-x-auto pb-3 scroll-smooth snap-x snap-mandatory"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[190px] shrink-0 snap-start sm:w-[205px] lg:w-[210px]"
          >
            <ProductCard product={product} variant="compact" />
          </div>
        ))}
      </div>

      {/* Left button (RTL next) */}
      <button
        type="button"
        onClick={() => scrollByDirection("next")}
        aria-label="محصول بعدی"
        className="absolute -left-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#DFD2B8] bg-[#FBF7EE] text-[#2D4C2B] shadow-md transition hover:border-[#2D4C2B] hover:bg-[#2D4C2B] hover:text-[#FBF7EE] md:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
    </div>
  );
}
