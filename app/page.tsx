import { Motion } from "@/components/motion";
import { Preloader } from "@/components/preloader";
import { Areas } from "@/components/sections/areas";
import { ComoFunciona } from "@/components/sections/como-funciona";
import { Contato } from "@/components/sections/contato";
import { Conteudo } from "@/components/sections/conteudo";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Sobre } from "@/components/sections/sobre";
import { Urgente } from "@/components/sections/urgente";
import { ScrollSteps } from "@/components/scroll-steps";
import { WhatsappFloat } from "@/components/whatsapp-float";
import { SITE_URL, site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Attorney",
  "@id": `${SITE_URL}/#advogado`,
  name: "Lucas Lustosa | Advogado Criminalista",
  description:
    "Advocacia criminal em Governador Valadares/MG: Tribunal do Júri, prisões, inquéritos, recursos e direito penal empresarial. Atendimento online em todo o Brasil.",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: site.address.country,
  },
  areaServed: [
    { "@type": "City", name: "Governador Valadares" },
    { "@type": "Country", name: "Brasil" },
  ],
  knowsAbout: [
    "Tribunal do Júri",
    "Audiência de custódia",
    "Inquérito policial",
    "Recursos criminais",
    "Dosimetria da pena",
    "Direito penal empresarial",
    "Lei Maria da Penha",
    "Crimes eleitorais",
    "Crimes de trânsito",
  ],
  sameAs: [site.instagram.url],
  // TODO: incluir "telephone" e "email" quando informados.
};

export default function Home() {
  return (
    <>
      <Preloader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main id="conteudo-principal">
        <Hero />
        <Urgente />
        <Areas />
        <Sobre />
        <ComoFunciona />
        <Conteudo />
        <Contato />
      </main>
      <Footer />
      <WhatsappFloat />
      <ScrollSteps />
      <Motion />
    </>
  );
}
