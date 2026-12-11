/* eslint-disable @next/next/no-css-tags, @next/next/no-page-custom-font */
import type { Metadata, Viewport } from "next";
import { KitScripts } from "@/components/KitScripts";
import { SITE } from "@/lib/site";
import "./globals.css";

const TITLE = "Acupuntura T.A.C.: acupuntura para el dolor en Ramos Mejía";
const DESCRIPTION =
  "Centro de acupuntura y terapias complementarias en la calle Buchardo, Ramos Mejía. Sesiones personales para dolores musculares, migrañas, estrés e insomnio. Turnos por WhatsApp.";

export const metadata: Metadata = {
  // Hasta que haya dominio, las imágenes para compartir apuntan a un dominio de prueba (.example).
  metadataBase: new URL(SITE.siteUrl || "https://acupuntura-tac.example"),
  title: TITLE,
  description: DESCRIPTION,
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
  openGraph: {
    type: "website",
    title: TITLE,
    description: "Sesiones de acupuntura, moxa, ventosas y quiropraxia en una casa de Ramos Mejía.",
    images: ["/share.jpg"],
    locale: "es_AR",
  },
  twitter: { card: "summary_large_image" },
  other: {
    "page-type": "service",
    "site-kind": "other",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#efe9e0",
};

/* Las etiquetas de abajo vienen del kit de taste (starter.html): el orden de los estilos importa
   (system.css, cards, motion, layout, íconos y después site.css con la paleta). */
const HEAD_SCRIPT =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);" +
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500);";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-type="service"
      data-radius="soft"
      data-buttons="solid"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <link rel="stylesheet" href="/site.css" />
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
        <link rel="modulepreload" href="/assets/system.js" />
        <link rel="modulepreload" href="/assets/motion/motion.js" />
        <link rel="modulepreload" href="/assets/layout/layout.js" />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/pinned-chapters/moment.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
        {/* <link rel="canonical" href="https://[dominio del centro]/"> cuando haya dominio */}
      </head>
      {/* suppressHydrationWarning: extensiones del navegador (por ejemplo ColorZilla, que agrega
          cz-shortcut-listen) cambian los atributos de <body> antes de que React hidrate. */}
      <body suppressHydrationWarning>
        {/*
          type: service
          deal: hero split, nav nav-split, close close-photo, footer footer-visit, rhythm surface-pairs,
                buttons solid, mark wordmark, grounds none (kind other), palette clay-pine, type hanken
          moments: pinned-chapters (#sesion, los tres pasos de la primera sesión),
                   word-highlight (#testimonios, la mejoría que cuentan los pacientes)
        */}
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
