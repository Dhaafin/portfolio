import "./globals.css";
import { Inter, Newsreader } from "next/font/google";
import SiteHeader from "@/components/organism/header/SiteHeader";
import SiteFooter from "@/components/organism/footer/SiteFooter";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import ChatbotWidget from "@/components/organism/chat/ChatbotWidget";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

export const metadata = {
  metadataBase: new URL("https://dhaafin.vercel.app"),
  title: "Dhaafin | Full-stack Developer",
  description:
    "Software engineer and full-stack developer based in Bandung — selected work, experience, and notes.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Dhaafin | Full-stack Developer",
    description:
      "Software engineer and full-stack developer based in Bandung — selected work, experience, and notes.",
    url: "https://dhaafin.vercel.app",
    siteName: "Dhaafin",
    type: "website",
    images: [
      {
        url: "/og-image-dark.png",
        width: 1200,
        height: 630,
        alt: "Dhaafin — Building thoughtful software that lives quietly on the web.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhaafin | Full-stack Developer",
    description:
      "Software engineer and full-stack developer based in Bandung — selected work, experience, and notes.",
    images: ["/og-image-dark.png"],
  },
};

export const viewport = {
  themeColor: "#151515",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable}`}>
      <body className="font-body antialiased bg-light-surface text-light-on-surface min-h-screen selection:bg-dark-outline/30 flex flex-col">
        <SmoothScrollProvider>
          <SiteHeader />
          <main className="grow flex flex-col">{children}</main>
          <SiteFooter />
          <ChatbotWidget />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
