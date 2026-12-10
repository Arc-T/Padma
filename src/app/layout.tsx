import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://padma.ir"),
  title: {
    default: "پادما | زیبایی طبیعی، داروهای گیاهی و محصولات سلامت",
    template: "%s | پادما",
  },
  description:
    "فروشگاه اینترنتی پادما؛ مرجع تخصصی محصولات زیبایی طبیعی، مراقبت پوست و مو، روغن‌ها و عصاره‌های گیاهی، دمنوش‌ها و فرآورده‌های اصیل گیاهی ایران.",
  keywords: [
    "پادما",
    "محصولات زیبایی طبیعی",
    "داروهای گیاهی",
    "گلاب طبیعی",
    "روغن گیاهی",
    "مراقبت پوست",
    "سلامت و تندرستی",
  ],
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "پادما",
    title: "پادما | زیبایی طبیعی، سلامتی ماندگار",
    description:
      "با محصولات طبیعی پادما، به زیبایی و سلامتی خود اهمیت دهید. ترکیب دانش کهن گیاه‌شناسی ایران با کیفیت امروز.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="min-h-screen flex flex-col font-sans antialiased selection:bg-[#2D4C2B] selection:text-[#FBF7EE]">
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
