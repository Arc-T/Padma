import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Clock, User, Home, ChevronLeft, ArrowRight, Info } from "lucide-react";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "مقاله یافت نشد" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | دانشنامه پادما`,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 lg:px-8">
      <nav aria-label="مسیر مقاله" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#6B7866]">
        <Link href="/" className="inline-flex items-center gap-1 hover:text-[#2D4C2B]">
          <Home className="h-3.5 w-3.5" />
          <span>خانه</span>
        </Link>
        <ChevronLeft className="h-3.5 w-3.5" />
        <Link href="/blog" className="hover:text-[#2D4C2B]">
          دانشنامه پادما
        </Link>
        <ChevronLeft className="h-3.5 w-3.5" />
        <span className="font-bold text-[#2D4C2B]">{post.title}</span>
      </nav>

      <div className="padma-card overflow-hidden rounded-[28px] p-6 sm:p-9">
        <span className="inline-block rounded-full bg-[#E6EAD8] px-3.5 py-1 text-xs font-bold text-[#2D4C2B]">
          {post.category}
        </span>

        <h1 className="mt-3 text-2xl font-black leading-snug text-[#243B23] sm:text-3xl">
          {post.title}
        </h1>
        <p className="mt-2 text-sm text-[#5A6756]">{post.subtitle}</p>

        <div className="mt-4 flex flex-wrap items-center gap-4 border-y border-[#EAE0CB] py-3 text-xs text-[#657260]">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 text-[#2D4C2B]" />
            {post.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#2D4C2B]" />
            {post.readTime}
          </span>
          <span>تاریخ انتشار: {post.publishedAt}</span>
        </div>

        <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#E5DAC4]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 840px"
            className="object-cover"
          />
        </div>

        <div className="mt-8 space-y-7">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-lg font-extrabold text-[#2D4C2B]">{section.heading}</h2>
              <div className="mt-2.5 space-y-3 text-sm leading-8 text-[#3E4F3C]">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {post.note && (
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#D4C6AA] bg-[#F5EEDD] p-4 text-xs leading-6 text-[#4D5D4B]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8E1F40]" />
            <p>{post.note}</p>
          </div>
        )}

        <div className="mt-8 border-t border-[#EAE0CB] pt-5">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-extrabold text-[#8E1F40] hover:underline"
          >
            <ArrowRight className="h-4 w-4" />
            <span>بازگشت به همه مقالات دانشنامه</span>
          </Link>
        </div>
      </div>

      {/* More Articles */}
      <div className="mt-10">
        <h2 className="mb-4 text-lg font-extrabold text-[#243B23]">مقالات مرتبط</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {otherPosts.map((item) => (
            <Link
              key={item.id}
              href={`/blog/${item.slug}`}
              className="padma-card flex items-center gap-3.5 rounded-2xl p-3.5"
            >
              <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl">
                <Image src={item.image} alt={item.title} fill sizes="96px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <p className="line-clamp-1 text-sm font-extrabold text-[#243B23]">
                  {item.title}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-[#5E6C5B]">{item.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
