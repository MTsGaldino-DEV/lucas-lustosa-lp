import { WhatsappButton } from "@/components/brand";

const passos = [
  {
    titulo: "Você tem direito ao silêncio",
    texto:
      "Ninguém é obrigado a produzir prova contra si. Você pode permanecer calado na abordagem, na delegacia e no interrogatório, e o silêncio não pode ser usado contra você (Constituição, art. 5º, LXIII).",
  },
  {
    titulo: "Peça para falar com um advogado",
    texto:
      "A pessoa presa tem direito à assistência de advogado e de ser informada sobre seus direitos. A prisão deve ser comunicada imediatamente ao juiz e à família ou a pessoa indicada (art. 5º, LXII e LXIII).",
  },
  {
    titulo: "Audiência de custódia em até 24 horas",
    texto:
      "Após a prisão em flagrante, a pessoa deve ser apresentada a um juiz em até 24 horas. É nesse momento que se analisa a legalidade da prisão e a possibilidade de liberdade (CPP, art. 310).",
  },
  {
    titulo: "Não assine nada sem ler",
    texto:
      "Depoimentos e termos podem ser usados no processo. Leia com atenção antes de assinar e, se possível, faça isso com orientação de um advogado.",
  },
];

export function Urgente() {
  return (
    <section
      id="urgente"
      aria-labelledby="urgente-title"
      // Seção mais importante do site: fundo com brilho bronze e bordas em bronze para se destacar das demais.
      className="relative border-y border-bronze/30 bg-[radial-gradient(ellipse_70%_60%_at_15%_0%,rgb(184_137_74/0.18),transparent_70%),radial-gradient(ellipse_50%_50%_at_100%_100%,rgb(184_137_74/0.08),transparent_70%)] bg-ink-2 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#d9a865,transparent)]"
      />
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-12">
        <div className="lg:sticky lg:top-16 lg:self-start">
          <p
            data-reveal
            className="inline-flex items-center gap-2.5 rounded-full border border-bronze/45 bg-bronze/10 px-4 py-2 text-[0.72rem] font-semibold tracking-[0.24em] text-bronze-soft uppercase"
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-bronze opacity-70 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-[#d9a865]" />
            </span>
            Atendimento urgente
          </p>
          <h2
            id="urgente-title"
            data-split
            className="mt-5 font-serif text-[clamp(2.6rem,6vw,5rem)] leading-[0.98] font-normal"
          >
            Preso, intimado ou investigado?
          </h2>
          <p data-reveal className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-mute">
            As primeiras horas importam. Conheça os direitos básicos que valem para qualquer pessoa e, se você ou
            alguém da sua família estiver nessa situação, procure orientação jurídica o quanto antes.
          </p>
          <div data-reveal className="mt-9">
            <WhatsappButton message="Olá, Dr. Lucas. Vim pelo site e preciso de orientação urgente sobre uma prisão, intimação ou investigação.">
              Falar agora pelo WhatsApp
            </WhatsappButton>
          </div>
        </div>

        <div>
        <ol>
          {passos.map((p, i) => (
            <li
              key={p.titulo}
              data-reveal
              className="grid grid-cols-[3.25rem_1fr] gap-4 border-t border-bronze/15 py-8 first:border-t-0 first:pt-0 sm:grid-cols-[4.5rem_1fr]"
            >
              <span className="font-serif text-4xl leading-none text-bronze sm:text-5xl" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-paper sm:text-xl">{p.titulo}</h3>
                <p className="mt-3 leading-relaxed text-mute">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[0.8rem] leading-relaxed text-mute/80">
          Conteúdo informativo. Cada situação exige análise individual e não substitui a consulta a um advogado.
        </p>
        </div>
      </div>
    </section>
  );
}
