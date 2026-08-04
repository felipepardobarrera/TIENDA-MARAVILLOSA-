import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/store-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AgeGate } from "@/components/age-gate";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://secreto-intimo.cl"),
  title: { default: "Secreto Íntimo | Bienestar y autocuidado", template: "%s | Secreto Íntimo" },
  description: "Tienda chilena de bienestar íntimo, autocuidado y regalos con despacho 100% discreto.",
  keywords: ["bienestar íntimo", "autocuidado", "tienda online Chile", "despacho discreto"],
  openGraph: { title: "Secreto Íntimo", description: "Bienestar que se siente propio.", type: "website", locale: "es_CL", images:[{url:"/og.png",width:1536,height:804,alt:"Secreto Íntimo — Bienestar que se siente propio"}] },
  twitter: { card:"summary_large_image", title:"Secreto Íntimo", description:"Bienestar que se siente propio.", images:["/og.png"] },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <StoreProvider>
          <AgeGate />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </StoreProvider>
      </body>
    </html>
  );
}
