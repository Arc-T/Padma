"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { formatPercent, formatRating, formatToman } from "@/lib/persian";

interface ProductCardProps {
  product: Product;
  variant?: "featured" | "catalog" | "compact";
}

export function ProductCard({ product, variant = "featured" }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, hydrated } = useStore();
  const liked = hydrated && isWishlisted(product.id);

  if (variant === "compact") {
    return (
      <article className="padma-card group relative flex flex-col overflow-hidden rounded-2xl p-2.5">
        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#F3EBD8]">
          <Link href={`/products/${product.slug}`} className="block h-full w-full">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 45vw, 200px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={liked ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
            className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#FBF7EE]/90 text-[#8E1F40] shadow-sm transition hover:scale-105"
          >
            <Heart className={`h-3.5 w-3.5 ${liked ? "fill-[#8E1F40]" : ""}`} />
          </button>
        </div>

        <div className="mt-2.5 flex flex-1 flex-col justify-between px-1 pb-0.5 text-center">
          <Link
            href={`/products/${product.slug}`}
            className="line-clamp-1 text-xs font-bold text-[#243B23] transition hover:text-[#8E1F40]"
          >
            {product.name}
          </Link>
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-[#2D4C2B]">
              {formatToman(product.price)}
            </span>
            <button
              type="button"
              onClick={() => addToCart(product.id, 1)}
              disabled={!product.inStock}
              aria-label={`افزودن ${product.name} به سبد خرید`}
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2D4C2B] text-[#FBF7EE] transition hover:bg-[#213A1F] disabled:opacity-45"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="padma-card group relative flex flex-col overflow-hidden rounded-[22px] p-3">
      {/* Top badges */}
      <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-2xl bg-[#F3EBD8]">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 280px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Discount badge top-right (RTL start) */}
        {product.discountPercent && (
          <span className="absolute right-2.5 top-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#8E1F40] text-xs font-extrabold text-[#FBF7EE] shadow-md">
            {formatPercent(product.discountPercent)}
          </span>
        )}

        {/* Out of stock overlay */}
        {!product.inStock && (
          <span className="absolute bottom-2.5 right-2.5 rounded-full bg-[#243B23]/85 px-3 py-1 text-[11px] font-semibold text-[#FBF7EE]">
            ناموجود
          </span>
        )}

        {/* Wishlist button top-left */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={liked ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
          className="absolute left-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#E5DAC4] bg-[#FBF7EE]/95 text-[#8E1F40] shadow-sm transition hover:scale-105"
        >
          <Heart className={`h-4 w-4 ${liked ? "fill-[#8E1F40]" : ""}`} />
        </button>
      </div>

      {/* Body */}
      <div className="mt-3.5 flex flex-1 flex-col px-1">
        <Link
          href={`/products/${product.slug}`}
          className="line-clamp-1 text-center text-[15px] font-bold text-[#243B23] transition hover:text-[#8E1F40]"
        >
          {product.name}
        </Link>

        {/* Rating row (catalog variant or optional) */}
        {variant === "catalog" && (
          <div className="mt-1.5 flex items-center justify-center gap-1 text-xs">
            <div className="flex items-center gap-0.5 text-[#E3A62A]">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-3.5 w-3.5 ${
                    star <= Math.round(product.rating)
                      ? "fill-[#E3A62A] text-[#E3A62A]"
                      : "text-[#D8CEB9]"
                  }`}
                />
              ))}
            </div>
            <span className="font-bold text-[#4C5C49]">{formatRating(product.rating)}</span>
          </div>
        )}

        {variant === "featured" ? (
          <div className="mt-3.5 flex items-center justify-between gap-2 pt-1">
            <div className="flex flex-col items-start">
              {product.originalPrice && (
                <span className="text-[11px] text-[#8E9689] line-through">
                  {formatToman(product.originalPrice, false)}
                </span>
              )}
              <span className="text-[15px] font-extrabold text-[#2D4C2B]">
                {formatToman(product.price)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product.id, 1)}
              disabled={!product.inStock}
              aria-label={`افزودن ${product.name} به سبد خرید`}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2D4C2B] text-[#FBF7EE] shadow-sm transition hover:bg-[#213A1F] active:scale-95 disabled:opacity-45"
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="mt-auto pt-3">
            <div className="mb-3 flex items-center justify-center gap-2">
              <span className="text-[15px] font-extrabold text-[#8E1F40]">
                {formatToman(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-[#8E9689] line-through">
                  {formatToman(product.originalPrice, false)}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => addToCart(product.id, 1)}
              disabled={!product.inStock}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2D4C2B] py-2.5 text-xs font-bold text-[#FBF7EE] shadow-sm transition hover:bg-[#213A1F] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-[#9BA596]"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>{product.inStock ? "افزودن به سبد خرید" : "ناموجود در انبار"}</span>
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
