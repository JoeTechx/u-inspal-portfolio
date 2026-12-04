import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Outfit } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "https://u-inspal-portfolio.vercel.app")
  ),
  title: "Olanrewaju Joseph Oyinloye | Frontend & Full-Stack Developer",
  description:
    "Portfolio of Olanrewaju Joseph Oyinloye (OJ) — Frontend & Full-Stack Developer specializing in Next.js, React, TypeScript, Three.js, React Native, and scalable full-stack web experiences.",
  keywords: [
    "Oyinloye Joseph",
    "Olanrewaju Joseph Oyinloye",
    "Frontend Developer",
    "Full-Stack Developer",
    "Next.js",
    "Three.js",
    "React",
    "TypeScript",
    "Lagos Nigeria",
  ],
  openGraph: {
    title: "Olanrewaju Joseph Oyinloye | Frontend & Full-Stack Developer",
    description:
      "Cinematic monochrome portfolio showcasing interactive 3D, full-stack web platforms, mobile apps, and engineering work.",
    type: "website",
    siteName: "OJ. — Oyinloye Joseph",
  },
  twitter: {
    card: "summary_large_image",
    title: "Olanrewaju Joseph Oyinloye | Frontend & Full-Stack Developer",
    description:
      "Cinematic monochrome portfolio showcasing interactive 3D, full-stack web platforms, mobile apps, and engineering work.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body
        suppressHydrationWarning
        className="bg-black text-white antialiased selection:bg-white selection:text-black"
      >
        {children}
        <Toaster
          theme="dark"
          position="top-right"
          toastOptions={{
            style: {
              background: "#0a0a0a",
              color: "#ffffff",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              fontFamily: "var(--font-body), sans-serif",
            },
          }}
        />
      </body>
    </html>
  );
}
