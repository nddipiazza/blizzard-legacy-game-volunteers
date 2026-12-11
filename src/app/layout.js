import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { getServerSession } from "next-auth/next";
import { authOptions } from '@/lib/auth';
import { NextAuthProvider } from "@/components/NextAuthProvider";
import { site } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "FixSC2 — StarCraft II Community Engineering", template: "%s · FixSC2" },
  description: site.description,
  openGraph: { title: "FixSC2", description: site.description, url: site.url, siteName: "FixSC2", type: "website" },
};

export default async function RootLayout({ children }) {
  const session = await getServerSession(authOptions);
  
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NextAuthProvider session={session}>
          <div className="flex flex-col min-h-screen">
            <Navigation />
            <main className="flex-grow pt-16">
              {children}
            </main>
            <Footer />
          </div>
        </NextAuthProvider>
      </body>
    </html>
  );
}
