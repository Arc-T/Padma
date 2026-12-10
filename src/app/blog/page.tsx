"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowLeft, BookOpen } from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data/blog";
import { LotusDivider, SectionRosette } from "@/components/brand/Ornaments";
import { NewsletterStrip } from "@/components/layout/NewsletterStrip";

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("همه مقالات");

  const filtered =
    selectedCategory === "همه مقالات"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="flex flex-col">
      {/* Header Banner */}
      <section className="border-b border-[#E3D7BF] bg-[#F4ECD9] py-10 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6EAD8] px-3.5 py-1 text-xs font-bold text-[#2D4C2B]">
            <BookOpen className="h-3.5 w-3.5" />
            <span>مرکز آموزش و گیاه‌شناسی</span>
          </span>
          <h1 className="mt-3 text-3xl font-black text-[#2D4C2B] sm:text-4xl">
            دانشنامه <span className="text-[#8E1F40]">پادما</span>
          </h1>
          <p className="mt-2 text-sm text-[#536250]">
            مقالات کاربردی و مستند درباره مراقبت طبیعی پوست و مو، شناخت گیاهان دارویی ایران و سبک زندگی سالم
          </p>
          <div className="mt-3 flex justify-center">
            <LotusDivider className="h-6 w-48" />
          </div>
        </div>
      </section>

      {/* Category Filter Pills & Articles Grid */}
      <section className="mx-auto w-full max-w-[1260px] px-4 py-10 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                selectedCategory === cat
                  ? "bg-[#2D4C2B] text-[#FBF7EE] shadow-sm"
                  : "border border-[#DFD2B8] bg-[#FBF7EE] text-[#455543] hover:border-[#2D4C2B]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mb-6 flex items-center gap-2">
          <SectionRosette className="h-5 w-5" />
          <h2 className="text-lg font-extrabold text-[#243B23]">{selectedCategory}</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <article
              key={post.id}
              className="padma-card group flex flex-col overflow-hidden rounded-[24px]"
            >
              <Link href={`/blog/${post.slug}`} className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3EBD8]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 rounded-full bg-[#FBF7EE]/90 px-3 py-1 text-[11px] font-bold text-[#2D4C2B]">
                  {post.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-3 text-[11px] text-[#6E7A69]">
                  <span>{post.publishedAt}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-2.5 text-lg font-extrabold leading-snug text-[#243B23] transition group-hover:text-[#8E1F40]"
                >
                  {post.title}
                </Link>

                <p className="mt-2 flex-1 text-xs leading-7 text-[#536250]">{post.excerpt}</p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2D4C2B] transition group-hover:text-[#8E1F40]"
                >
                  <span>مطالعه کامل مقاله</span>
                  <ArrowLeft className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <NewsletterStrip />
    </div>
  );
}
