import { SectionHeading } from "@/components/brand";

const areas = [
  {
    titulo: "Tribunal do Júri",
    texto:
      "Defesa em crimes dolosos contra a vida, da fase de instrução à sessão plenária, com preparação da tese e sustentação oral perante os jurados.",
  },
  {
    titulo: "Defesa em inquérito e delegacia",
    texto:
      "Acompanhamento de depoimentos e interrogatórios, acesso aos autos da investigação e atuação desde a fase policial.",
  },
  {
    titulo: "Audiência de custódia e prisões",
    texto:
      "Análise da legalidade da prisão, atuação na audiência de custódia, pedidos de liberdade provisória, revogação de preventiva e habeas corpus.",
  },
  {
    titulo: "Recursos e sustentação oral",
    texto:
      "Apelações e recursos aos tribunais, com atenção especial à dosimetria da pena, e sustentação oral nas sessões de julgamento.",
  },
  {
    titulo: "Direito penal empresarial",
    texto:
      "Orientação a empresários em inquéritos, buscas e apreensões, bloqueio de contas e prevenção de riscos penais na atividade empresarial.",
  },
  {
    titulo: "Lei Maria da Penha",
    texto: "Atuação técnica em procedimentos e medidas protetivas no âmbito da Lei 11.340/2006.",
  },
  {
    titulo: "Crimes eleitorais",
    texto: "Defesa em investigações e ações penais relacionadas a condutas previstas na legislação eleitoral.",
  },
  {
    titulo: "Crimes de trânsito",
    texto:
      "Defesa em casos de homicídio e lesão culposa na direção de veículo, embriaguez ao volante e demais crimes do Código de Trânsito.",
  },
];

export function Areas() {
  return (
    <section id="areas" aria-labelledby="areas-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="areas-title"
            eyebrow="Áreas de atuação"
            title="Atuação concentrada no direito penal."
          />
          <p data-reveal className="max-w-sm leading-relaxed text-mute lg:pb-2">
            Dois públicos, a mesma técnica: pessoas investigadas, presas ou acusadas e suas famílias, e empresários
            diante de riscos penais.
          </p>
        </div>

        <ul className="mt-12 grid sm:mt-16 gap-px overflow-clip rounded-[4px] border border-paper/[0.07] bg-paper/[0.07] sm:grid-cols-2 lg:grid-cols-4">
          {/* Sem numeração: as áreas não são uma sequência. Mobile compacto para a lista não virar 3 telas. */}
          {/* Mobile: só os 4 primeiros como card; os demais viram a linha abaixo. */}
          {areas.map((a, i) => (
            <li
              key={a.titulo}
              data-reveal
              className={`area-card group relative flex flex-col bg-ink-2 px-5 py-6 transition-colors duration-500 hover:bg-ink-3 sm:min-h-[15rem] sm:p-8 ${i >= 4 ? "max-sm:hidden" : ""}`}
            >
              <span className="hidden h-px w-8 bg-bronze sm:block" aria-hidden="true" />
              <h3 className="font-serif text-[1.5rem] leading-tight text-paper sm:mt-8 sm:text-[1.75rem]">{a.titulo}</h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-mute sm:mt-4">{a.texto}</p>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-bronze to-transparent transition-transform duration-700 group-hover:scale-x-100"
              />
            </li>
          ))}
        </ul>

        <p data-reveal className="mt-6 text-[0.92rem] leading-relaxed text-mute sm:hidden">
          <span className="text-bronze-soft">Também: </span>
          {areas
            .slice(4)
            .map((a) => a.titulo)
            .join(" · ")}
          .
        </p>
      </div>
    </section>
  );
}
