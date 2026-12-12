import Image from "next/image";
import { SectionHeading, WhatsappButton } from "@/components/brand";
import hallPhoto from "@/public/images/salao.webp";

const passos = [
  {
    titulo: "Contato",
    texto:
      "Você envia uma mensagem pelo WhatsApp ou agenda um horário. O atendimento pode ser presencial em Governador Valadares ou online, por videochamada, de qualquer lugar do Brasil.",
  },
  {
    titulo: "Análise do caso",
    texto:
      "Escuta atenta dos fatos, leitura dos documentos e dos autos disponíveis e explicação clara sobre a situação processual e os caminhos possíveis.",
  },
  {
    titulo: "Estratégia de defesa",
    texto:
      "Definição das medidas cabíveis em cada fase, do inquérito ao julgamento, com transparência sobre riscos, prazos e etapas.",
  },
  {
    titulo: "Acompanhamento",
    texto:
      "Atuação em audiências, plenário e tribunais, com retorno sobre cada movimentação relevante do processo.",
  },
];

export function ComoFunciona() {
  return (
    <section
      id="atendimento"
      aria-labelledby="atendimento-title"
      className="relative isolate overflow-hidden py-24 sm:py-36"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20" data-parallax="0.1">
        <Image
          src={hallPhoto}
          alt=""
          fill
          sizes="100vw"
          className="scale-110 object-cover object-[20%_center] opacity-70"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#050505_0%,rgb(5_5_5/0.45)_30%,rgb(5_5_5/0.6)_70%,#050505_100%)]"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="atendimento-title"
          eyebrow="Como funciona o atendimento"
          title="Do primeiro contato ao acompanhamento do processo."
          intro="Um processo claro, com comunicação direta em cada etapa. Atendimento presencial em Governador Valadares e online em todo o Brasil."
        />

        <ol className="relative mt-20 grid gap-12 lg:grid-cols-4 lg:gap-10">
          {/* Linha bronze que se desenha ao rolar: vertical no mobile, horizontal no desktop. */}
          <span
            aria-hidden="true"
            data-draw="y"
            className="absolute top-2 bottom-2 left-[0.6875rem] w-px origin-top bg-gradient-to-b from-bronze via-bronze/60 to-bronze/10 lg:hidden"
          />
          <span
            aria-hidden="true"
            data-draw="x"
            className="absolute top-[0.6875rem] right-0 left-0 hidden h-px origin-left bg-gradient-to-r from-bronze via-bronze/60 to-bronze/10 lg:block"
          />
          {passos.map((p, i) => (
            <li key={p.titulo} data-reveal className="relative pl-12 lg:pt-14 lg:pl-0">
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 flex size-[1.375rem] items-center justify-center rounded-full border border-bronze bg-ink"
              >
                <span className="size-1.5 rounded-full bg-bronze" />
              </span>
              <span className="text-[0.7rem] font-semibold tracking-[0.24em] text-bronze uppercase">
                Etapa {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-serif text-[2rem] leading-tight text-paper">{p.titulo}</h3>
              <p className="mt-4 leading-relaxed text-mute">{p.texto}</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-16">
          <WhatsappButton>Iniciar atendimento pelo WhatsApp</WhatsappButton>
        </div>
      </div>
    </section>
  );
}
