import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Pixelify_Sans,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { InitialSplashLoader } from "@/components/layout/InitialSplashLoader";
import { UserLibraryProvider } from "@/components/providers/UserLibraryProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const rawEnvUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const vercelProdUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : null;
const vercelPreviewUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : null;

const siteUrl =
  rawEnvUrl && !rawEnvUrl.includes("localhost")
    ? rawEnvUrl
    : vercelProdUrl || vercelPreviewUrl || rawEnvUrl || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "uidex — Curated UI Library & Design System Discovery Platform",
    template: "%s · uidex",
  },
  description:
    "Discover, explore, and bookmark UI component libraries, design systems, animation engines, icon sets, and frontend tools from across the web.",
  openGraph: {
    type: "website",
    siteName: "uidex",
    title: "uidex — Curated UI Library Discovery Platform",
    description:
      "A clean, centralized index of UI libraries, component kits, motion engines, and icon collections.",
  },
  twitter: {
    card: "summary_large_image",
    title: "uidex — Curated UI Library Discovery Platform",
    description:
      "Discover and organize UI libraries, design systems, and frontend craft in one place.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${pixelify.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#FAFBFD] text-[#0B1220] selection:bg-blue-100 selection:text-blue-900">
        <InitialSplashLoader />
        <UserLibraryProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </UserLibraryProvider>
      </body>
    </html>
  );
}
