import Image from "next/image";
import sobrePhoto from "@/public/images/lucas-lustosa-sobre.webp";

// Especialidades: o que mais diferencia a atuação.
const destaques = [
  { titulo: "Tribunal do Júri", texto: "Sustentação oral em plenário, perante os jurados." },
  { titulo: "Recursos e dosimetria", texto: "Recursos aos tribunais, com foco no cálculo da pena." },
  { titulo: "Penal empresarial", texto: "Inquéritos, buscas e bloqueios de contas de empresários." },
];

export function Sobre() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24 lg:px-12">
        {/* Recorte 4:5 gerado por scripts/optimize-images.mjs (sem o livro aberto da mesa). */}
        <div
          data-reveal
          // Mobile: depois do texto e mais baixa (4:3, presa no topo para manter rosto e mãos).
          className="relative order-last aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-paper/[0.08] sm:aspect-[4/5] sm:max-w-[380px] lg:order-none lg:max-w-[520px]"
        >
          <Image
            src={sobrePhoto}
            alt="Lucas Lustosa sentado à mesa do escritório, de terno escuro e óculos, com estante de livros ao fundo"
            fill
            sizes="(min-width: 1024px) 40vw, (min-width: 640px) 380px, 100vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-6 border border-bronze/25" aria-hidden="true" />
        </div>

        <div>
          <p className="eyebrow" data-reveal>
            Sobre
          </p>
          <h2
            id="sobre-title"
            data-split
            className="mt-5 font-serif text-[clamp(2.4rem,5.2vw,4.4rem)] leading-[1.02] font-normal"
          >
            Técnica, firmeza e clareza em cada etapa da defesa.
          </h2>
          <p data-reveal className="mt-8 max-w-2xl text-[1.05rem] leading-relaxed text-paper/80">
            Advogado criminalista em <strong className="font-medium text-paper">Governador Valadares/MG</strong>, com
            escritório no bairro Lourdes. Defende pessoas investigadas, presas ou acusadas, suas famílias e
            empresários, presencialmente em Valadares e online em todo o Brasil.
          </p>

          <p data-reveal className="mt-10 text-[0.72rem] font-semibold tracking-[0.24em] text-bronze-soft uppercase">
            Especialidades
          </p>
          <ul className="mt-4 grid gap-px overflow-hidden rounded-[4px] border border-paper/[0.07] bg-paper/[0.07] sm:grid-cols-3">
            {destaques.map((d) => (
              <li key={d.titulo} data-reveal className="bg-ink p-6">
                <span className="mb-4 block h-px w-8 bg-bronze" aria-hidden="true" />
                <h3 className="font-serif text-xl leading-tight text-paper">{d.titulo}</h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-mute">{d.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
