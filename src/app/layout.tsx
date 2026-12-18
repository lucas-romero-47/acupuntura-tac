import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Acupuntura para el dolor en Ramos Mejía`,
  description: site.description,
  openGraph: {
    title: `${site.name} | Acupuntura para el dolor en Ramos Mejía`,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "es_AR",
    type: "website",
    images: [{ url: "/photos/salon-acupuntura.jpg", width: 1447, height: 1087, alt: "Sala de atención de Acupuntura T.A.C" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  other: { "page-type": "service", "site-kind": "other" },
};

export const viewport: Viewport = {
  themeColor: "#f7f3ea",
  viewportFit: "cover",
};

const enterScript =
  "var d=document.documentElement;d.classList.add('m-enter','m-reveal');setTimeout(()=>d.classList.add('m-enter-done'),700);setTimeout(()=>{if(!d.classList.contains('m-reveal-on'))d.classList.remove('m-reveal')},3000)";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-type="service"
      data-radius="soft"
      data-buttons="solid"
      className={`${montserrat.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: enterScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
