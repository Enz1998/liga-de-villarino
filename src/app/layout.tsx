import type { Metadata } from "next";
import { Suspense } from "react";
import { Oswald, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Liga de Fútbol de Villarino — Portal Oficial",
  description:
    "Portal oficial de la Asociación de Fútbol de Villarino. Primera División Masculina, Reserva, Veteranos, Copas, Cronograma y Tribunal de Penas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${oswald.variable} ${sourceSans.variable} h-full`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('liga-villarino-theme');if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F3F5F8] dark:bg-[#0B1120] text-[#111827] dark:text-[#F3F4F6] overflow-x-hidden">
        <ThemeProvider>
          <Suspense
            fallback={
              <header className="h-[104px] w-full bg-[#081B4B]" />
            }
          >
            <Navbar />
          </Suspense>
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
