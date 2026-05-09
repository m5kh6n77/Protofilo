import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import AnimatedHeadline from "@/components/AnimatedHeadline";
import { ScrollEffects } from "@/components/ScrollEffects";

export const metadata: Metadata = {
  title:
    "DPLand - Mohsen Khorasani FullStack Developer - محسن خراسانی | فریلنسر و توسعه‌دهنده",
  description:
    "DPLand - Mohsen Khorasani FullStack Developer - محسن خراسانی توسعه دهنده فول استک",
  icons: {
    icon: "/assets/images/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <head>
        {/* معادل تگ‌های meta غیر ضروری برای metadata */}
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        {/* لینک‌های css قالب */}
        <link rel="stylesheet" href="/assets/css/vendor/fontawesome.css" />
        <link rel="stylesheet" href="/assets/css/vendor/animate.min.css" />
        <link
          rel="stylesheet"
          href="/assets/css/vendor/bootstrap.min.rtl.css"
        />
        <link rel="stylesheet" href="/assets/css/style.rtl.css" />
      </head>
      <body className="min-h-full flex flex-col">
        <AnimatedHeadline />
        <ScrollEffects />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
