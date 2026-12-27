import type { Metadata, Viewport } from "next";
import { Sora, Inter } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sora", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-inter-var", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: ["barramento blindado", "busway", "bus duct", "instalação de barramento blindado", "manutenção de barramento", "comissionamento elétrico", "DMS Strategy"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "DMS Strategy — Especialistas em barramento blindado" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F0F8" },
    { media: "(prefers-color-scheme: dark)", color: "#0F0C13" },
  ],
  width: "device-width",
  initialScale: 1,
};

/** Executa antes da pintura: marca JS ativo e pula a abertura se já vista na sessão. */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('dms-intro-seen')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-seen','intro-done')}}catch(e){}})();`;

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  slogan: siteConfig.slogan,
  url: siteConfig.url,
  email: siteConfig.contact.email,
  telephone: `+${siteConfig.contact.whatsapp}`,
  logo: `${siteConfig.url}/brand/dms-strategy-logo.png`,
  description: siteConfig.description,
  knowsAbout: ["Barramento blindado", "Busway", "Instalações elétricas", "Comissionamento", "Ensaios de isolamento"],
  sameAs: [siteConfig.social.instagram.url],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${sora.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-grafite focus:px-5 focus:py-3 focus:text-white">
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
