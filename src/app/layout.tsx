import type { Metadata } from "next";
import { Cormorant_Garamond, JetBrains_Mono, DM_Sans } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import { ActiveSectionProvider } from "@/components/providers/ActiveSectionProvider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-jetbrains",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-sans",
});

export const metadata = {
  title: "Bhavya Shree D — IT Recruiter",
  description: "IT Recruiter bridging the gap between tech and talent.",
  openGraph: {
    title: "Bhavya Shree D — IT Recruiter",
    description: "IT Recruiter bridging the gap between tech and talent.",
    url: "https://yourportfolio.vercel.app",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${jetbrains.variable} ${dmSans.variable} bg-background text-foreground antialiased`}
      >
        <ActiveSectionProvider>
          <div className="xl:grid xl:grid-cols-[13rem_1fr]">
            <Sidebar />
            <main className="min-h-screen pl-8 xl:pl-12">{children}</main>
          </div>
        </ActiveSectionProvider>
      </body>
    </html>
  );
}