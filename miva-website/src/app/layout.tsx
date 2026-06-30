import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "@/components/providers/SessionProvider";
import { OrganizationSchema, LocalBusinessSchema } from "@/components/schema/OrganizationSchema";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "MIVA | Software sob medida",
    template: "%s | MIVA",
  },
  description:
    "Desenvolvedor independente criando sistemas e sites que funcionam de verdade.",
  keywords: [
    "sistemas sob medida",
    "desenvolvimento web",
    "sites profissionais",
    "Pariquera-Açu",
    "Vale do Ribeira",
  ],
  authors: [{ name: "MIVA", url: "https://miva.com.br" }],
  creator: "MIVA",
  publisher: "MIVA",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://miva.com.br"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "MIVA",
    title: "MIVA | Software sob medida",
    description: "Desenvolvedor independente criando sistemas e sites que funcionam de verdade.",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: "MIVA | Software sob medida",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MIVA | Software sob medida",
    description: "Desenvolvedor independente criando sistemas e sites que funcionam de verdade.",
    images: ["/api/og"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0c1220",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${plusJakarta.variable} h-full antialiased`}
    >
      <head>
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <OrganizationSchema />
        <LocalBusinessSchema />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--color-accent-primary)] focus:px-4 focus:py-2 focus:text-[var(--color-bg-primary)] focus:text-sm focus:font-medium"
        >
          Pular para o conteúdo principal
        </a>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
