import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Leaf, FlaskConical, HeartHandshake, ShieldCheck, ArrowLeft } from "lucide-react";
import { PadmaLogo } from "@/components/brand/PadmaLogo";
import { LotusDivider, SectionRosette } from "@/components/brand/Ornaments";
import { NewsletterStrip } from "@/components/layout/NewsletterStrip";

export const metadata: Metadata = {
  title: "درباره پادما",
  description:
    "داستان برند پادما؛ پیوند دانش کهن گیاه‌شناسی ایران با مراقبت طبیعی امروز برای زیبایی و سلامتی پایدار.",
};

const PILLARS = [
  {
    icon: Leaf,
    title: "انتخاب دقیق مواد اولیه گیاهی",
    desc: "گلبرگ‌های گل محمدی، روغن‌های پرس سرد و گیاهان معطر از کشت‌های منتخب و در فصل برداشت ایده‌آل تهیه می‌شوند.",
  },
  {
    icon: FlaskConical,
    title: "صداقت و شفافیت علمی",
    desc: "ما در پادما میان کاربردهای سنتی گیاهان در فرهنگ ایران و یافته‌های پژوهشی امروز تفکیک روشن قائل می‌شویم و از ادعاهای درمانی غیرمستند پرهیز می‌کنیم.",
  },
  {
    icon: ShieldCheck,
    title: "فرمولاسیون ملایم و ایمن",
    desc: "حذف افزودنی‌های شیمیایی خشن، پارابن و اسانس‌های مصنوعی سنگین برای تجربه‌ای سازگار با پوست‌های حساس.",
  },
  {
    icon: HeartHandshake,
    title: "همراهی واقعی با مشتریان",
    desc: "پشتیبانی صادقانه در انتخاب محصول مناسب نوع پوست و سبک زندگی شما، پیش و پس از خرید.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-[#E3D7BF] bg-[#F4ECD9]">
        <div className="relative mx-auto max-w-[1260px] px-4 py-12 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <PadmaLogo variant="light-bg" size="md" showTagline />
              <h1 className="mt-5 text-3xl font-black leading-tight text-[#2D4C2B] sm:text-4xl">
                ریشه در طبیعت ایران، <span className="text-[#8E1F40]">نگاه به فردا</span>
              </h1>
              <p className="mt-4 text-sm leading-8 text-[#465644] sm:text-[15px]">
                «پادما» در فرهنگ کهن مشرق‌زمین نماد نیلوفر، پاکی، شکوفایی و توازن طبیعی است.
                ما پادما را با این باور پایه‌گذاری کردیم که مراقبت از زیبایی و تندرستی باید
                ساده، شفاف، الهام‌گرفته از طبیعت و به دور از هیاهو و وعده‌های اغراق‌آمیز باشد.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-[#8E1F40] px-6 py-3 text-xs font-bold text-[#FBF7EE] transition hover:bg-[#711632]"
                >
                  <span>مشاهده محصولات پادما</span>
                  <ArrowLeft className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C7B593] bg-[#FBF7EE] px-6 py-3 text-xs font-bold text-[#2D4C2B] hover:border-[#2D4C2B]"
                >
                  <span>گفت‌وگو با ما</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border-2 border-[#E3D7BF] shadow-xl">
                <Image
                  src="/images/persian-architecture.jpg"
                  alt="الهام از باغ‌های اصیل ایرانی در برند پادما"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="mx-auto w-full max-w-[1260px] px-4 py-14 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-black text-[#243B23]">ارزش‌ها و تعهد پادما</h2>
          <div className="mt-2 flex justify-center">
            <LotusDivider className="h-6 w-48" />
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="padma-card rounded-[24px] p-6">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6EAD8] text-[#2D4C2B]">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-base font-extrabold text-[#243B23]">{title}</h3>
              <p className="mt-2.5 text-xs leading-7 text-[#4E5E4C]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story + Mortar Image */}
      <section id="quality" className="mx-auto w-full max-w-[1260px] px-4 pb-14 lg:px-8">
        <div className="padma-card overflow-hidden rounded-[28px] p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E5DAC4]">
                <Image
                  src="/images/brand-mortar-pestle.jpg"
                  alt="فرآوری اصیل گیاهان در پادما"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <SectionRosette className="h-6 w-6" />
                <h2 className="text-xl font-extrabold text-[#243B23] sm:text-2xl">
                  استاندارد کیفیت، بازگشت کالا و حریم خصوصی
                </h2>
              </div>
              <p className="text-sm leading-8 text-[#465644]">
                تمامی محصولات پادما در بسته‌بندی‌های محافظ (به‌ویژه شیشه‌های کهربایی و مات برای
                حفظ اسانس‌های گیاهی در برابر نور) عرضه می‌شوند. پیش از ارسال، سلامت فیزیکی و
                تاریخ تولید هر بسته به‌دقت بررسی می‌گردد.
              </p>
              <div id="privacy" className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E5DAC4] bg-[#F5EEDD] p-4">
                  <h3 className="text-xs font-extrabold text-[#2D4C2B]">شرایط بازگشت کالا</h3>
                  <p className="mt-1.5 text-xs leading-6 text-[#546352]">
                    در صورت آسیب‌دیدگی در ارسال یا مغایرت محصول، تا ۷ روز پس از تحویل امکان
                    تعویض یا بازگشت کامل وجه با هماهنگی پشتیبانی فراهم است.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E5DAC4] bg-[#F5EEDD] p-4">
                  <h3 className="text-xs font-extrabold text-[#2D4C2B]">حریم خصوصی کاربران</h3>
                  <p className="mt-1.5 text-xs leading-6 text-[#546352]">
                    اطلاعات تماس و نشانی شما صرفاً برای پردازش و ارسال سفارش استفاده شده و تحت
                    هیچ شرایطی در اختیار شخص ثالث قرار نمی‌گیرد.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <NewsletterStrip />
    </div>
  );
}
