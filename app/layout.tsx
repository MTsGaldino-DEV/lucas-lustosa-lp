import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { IconSprite } from "@/components/icons";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// Títulos: Cormorant Garamond (serif editorial de alto contraste, sóbria em tamanho grande).
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

// Itálico só aparece num trecho do título do hero: fica fora do preload para aliviar o caminho crítico.
const cormorantItalic = Cormorant_Garamond({
  variable: "--font-cormorant-italic",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
  preload: false,
});

// Corpo: Manrope (sans legível, levemente geométrica).
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const title = "Lucas Lustosa | Advogado Criminalista em Governador Valadares/MG";
const description =
  "Advogado criminalista em Governador Valadares/MG. Atuação em Tribunal do Júri, prisões e audiência de custódia, inquéritos, recursos e direito penal empresarial. Atendimento presencial e online em todo o Brasil.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: "Lucas Lustosa Advocacia Criminal",
  keywords: [
    "advogado criminalista Governador Valadares",
    "advogado criminal Valadares",
    "Tribunal do Júri",
    "audiência de custódia",
    "direito penal empresarial",
    "advogado criminalista online",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Lucas Lustosa | Advogado Criminalista",
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Lucas Lustosa, advogado criminalista" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: o script do Preloader (só na home, app/page.tsx) pode acrescentar "pre-seen" à classe do <html>.
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${cormorantItalic.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body>
        <IconSprite />
        <a
          href="#conteudo-principal"
          className="sr-only z-[60] rounded-[3px] bg-paper px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
