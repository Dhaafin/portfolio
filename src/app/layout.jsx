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
  title: "Dhaafin | Full-stack Developer",
  description:
    "Software engineer and full-stack developer based in Bandung — selected work, experience, and notes.",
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
