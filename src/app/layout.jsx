import "./globals.css";
import { Inter, Jost, Cormorant_Garamond, Newsreader } from "next/font/google";
import SiteHeader from "@/components/organism/header/SiteHeader";
import SiteFooter from "@/components/organism/footer/SiteFooter";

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
const jost = Jost({ subsets: ["latin"], variable: "--font-jost" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["italic", "normal"],
  variable: "--font-cormorant",
});

import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import ChatbotWidget from "@/components/organism/chat/ChatbotWidget";

export const metadata = {
  title: "Dhaafin | Full-stack Developer",
  description:
    "Software engineer and full-stack developer based in Bandung — selected work, experience, and notes.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} ${jost.variable} ${cormorant.variable}`}
    >
      <body className="font-sans antialiased bg-mesh min-h-screen selection:bg-dark-outline/40 flex flex-col">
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
