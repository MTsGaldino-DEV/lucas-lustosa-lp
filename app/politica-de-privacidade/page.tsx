import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidade | Lucas Lustosa, Advogado Criminalista",
  description: "Como este site trata dados pessoais, em conformidade com a LGPD (Lei 13.709/2018).",
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function PoliticaDePrivacidade() {
  return (
    <main id="conteudo-principal" className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <Link href="/" aria-label="Voltar ao início" className="inline-block rounded-sm">
        <Logo id="logo-politica" />
      </Link>

      <h1 className="mt-14 font-serif text-[clamp(2.4rem,6vw,3.6rem)] leading-tight font-normal">
        Política de privacidade
      </h1>
      {/* TODO: revisar este texto com o cliente antes da publicação. */}
      <p className="mt-3 text-sm text-mute">Última atualização: novembro de 2026.</p>

      <div className="mt-10 space-y-8 leading-relaxed text-paper/85 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-paper [&_p]:mt-3">
        <section>
          <h2>1. Quem é o responsável</h2>
          <p>
            Este site é mantido por {site.name}, {site.role}, {site.oab}, com escritório em {site.address.street},{" "}
            {site.address.district}, {site.address.city}/{site.address.state}.
          </p>
        </section>

        <section>
          <h2>2. Quais dados este site coleta</h2>
          <p>
            Nenhum. O site não usa cadastro, não armazena dados em servidor e não utiliza ferramentas de análise ou
            publicidade. O formulário de contato apenas monta uma mensagem no seu navegador e abre o WhatsApp; o envio
            só acontece se você decidir mandar a mensagem por lá.
          </p>
        </section>

        <section>
          <h2>3. Serviços de terceiros</h2>
          <p>
            Ao abrir o WhatsApp ou o Instagram, ao assistir a um vídeo do Instagram exibido no site, ou ao carregar o
            mapa do Google Maps na seção de contato, você passa a
            interagir com serviços de terceiros, que tratam dados conforme as próprias políticas de privacidade (Meta e
            Google).
          </p>
        </section>

        <section>
          <h2>4. Mensagens recebidas</h2>
          <p>
            As informações que você enviar pelo WhatsApp são usadas apenas para responder ao seu contato e, se for o
            caso, para a prestação do serviço jurídico, sob o dever de sigilo profissional previsto no Estatuto da
            Advocacia (Lei 8.906/1994).
          </p>
        </section>

        <section>
          <h2>5. Seus direitos</h2>
          <p>
            Pela Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode pedir confirmação, acesso, correção ou
            exclusão dos seus dados. Para isso, entre em contato pelo WhatsApp do escritório
            {site.email ? ` ou pelo e-mail ${site.email}` : ""}.
            {/* TODO: incluir e-mail para solicitações de titulares quando disponível. */}
          </p>
        </section>
      </div>

      <Link
        href="/"
        className="mt-14 inline-block text-bronze-soft underline decoration-bronze/40 underline-offset-4 hover:decoration-bronze"
      >
        Voltar ao site
      </Link>
    </main>
  );
}
