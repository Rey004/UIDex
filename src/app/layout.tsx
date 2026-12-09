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
import { getSiteUrl } from "@/lib/config/site";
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

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "uidex — UI Discovery Toolkit, Design Skills & MCP",
    template: "%s · uidex",
  },
  description:
    "Your AI-ready UI discovery toolkit: explore frontend libraries, grab reusable SKILL.md Design Skills, and connect UIDEX MCP inside Cursor, Claude, and VS Code.",
  openGraph: {
    type: "website",
    siteName: "uidex",
    title: "uidex — UI Libraries, Design Skills & MCP Toolkit",
    description:
      "Discover UI libraries, compare stacks, download Agent Design Skills (SKILL.md), and query the catalog directly via UIDEX MCP.",
  },
  twitter: {
    card: "summary_large_image",
    title: "uidex — UI Libraries, Design Skills & MCP Toolkit",
    description:
      "Discover UI libraries, grab reusable SKILL.md Design Skills, and connect UIDEX MCP inside your AI coding workflow.",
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
