import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const siteUrl = "https://www.seuescritorio.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Seu Escritório | Arquitetura e Design",
    template: "%s | Seu Escritório",
  },
  description:
    "Seu Escritório é um estúdio de arquitetura dedicado a projetos residenciais, comerciais e institucionais que unem sofisticação, funcionalidade e atemporalidade.",
  keywords: [
    "arquitetura",
    "design de interiores",
    "escritório de arquitetura",
    "projetos residenciais",
    "projetos comerciais",
  ],
  authors: [{ name: "Seu Escritório" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Seu Escritório",
    title: "Seu Escritório | Arquitetura e Design",
    description:
      "Estúdio de arquitetura dedicado a projetos que unem sofisticação, funcionalidade e atemporalidade.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Seu Escritório de Arquitetura",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Seu Escritório | Arquitetura e Design",
    description:
      "Estúdio de arquitetura dedicado a projetos que unem sofisticação, funcionalidade e atemporalidade.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ArchitectureFirm",
              name: "Seu Escritório",
              url: siteUrl,
              description:
                "Estúdio de arquitetura dedicado a projetos residenciais, comerciais e institucionais.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Rua Exemplo, 000",
                addressLocality: "Cidade Fictícia",
                addressRegion: "UF",
                addressCountry: "BR",
              },
            }),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
