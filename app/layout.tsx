import type { Metadata } from "next";
import { Suspense } from "react";
import { Chakra_Petch, Inter, JetBrains_Mono } from "next/font/google";
import "leaflet/dist/leaflet.css";
import "./globals.css";
import { VtScadaShell } from "@/src/components/shell/VtScadaShell";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const chakraPetch = Chakra_Petch({
  variable: "--font-chakra",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DGCA RMMS — VTScada Operational Console",
  description: "Directorate General of Civil Aviation Indonesia RMMS SCADA UI Prototype",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${chakraPetch.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="h-full overflow-hidden bg-[#001237] text-white">
        <Suspense fallback={<div className="h-screen w-screen bg-[#001237]" />}>
          <VtScadaShell>{children}</VtScadaShell>
        </Suspense>
      </body>
    </html>
  );
}
