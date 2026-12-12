import { SectionHeading } from "@/components/brand";
import { InstagramIcon } from "@/components/icons";
import { type Reel, Reels } from "@/components/reels";
import { site } from "@/lib/site";

// Reels do @criminalistalustosa escolhidos por ligação com as áreas do site (e visualizações).
// `reel` = código da URL instagram.com/reel/<código>/. Sem código, o card leva ao perfil.
const temas: Reel[] = [
  { tag: "Inquérito", titulo: "B.O. registrado contra você: o que acontece depois", reel: "DePU0Epxmd1" },
  { tag: "Direitos", titulo: "Responder a processo não tira seus direitos", reel: "DbdEh1fR0lX" },
  { tag: "Dosimetria", titulo: "3 anos a mais de prisão por erro no cálculo da pena", reel: "DdmSYVexDsC" },
  { tag: "Júri", titulo: "Ninguém é culpado antes do fim do processo", reel: "CijJXAvOgM7" },
  { tag: "Audiência", titulo: "Como a defesa conduz a oitiva de testemunhas", reel: "DbBv_mlR4h8" },
  { tag: "Eleitoral", titulo: "Crimes eleitorais que o cidadão comete sem saber", reel: "DdY7RHXx10b" },
];

export function Conteudo() {
  return (
    <section id="conteudo" aria-labelledby="conteudo-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="conteudo-title"
            eyebrow="Conteúdo"
            title="Direito penal explicado com clareza."
            intro="Conteúdo informativo publicado no Instagram, sobre direitos, processo penal e temas do dia a dia."
          />
          <a
            data-reveal
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 self-start rounded-[3px] border border-paper/15 px-5 py-3 text-sm text-paper transition-colors hover:border-bronze hover:text-bronze-soft lg:self-auto"
          >
            <InstagramIcon className="size-4" />
            {site.instagram.handle}
            <span className="sr-only"> (abre o Instagram em nova aba)</span>
          </a>
        </div>

        <Reels items={temas} />
      </div>
    </section>
  );
}
