import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { WhatsappButton } from "@/components/brand";
import { buttonVariants } from "@/components/ui/button";
import heroPhoto from "@/public/images/lucas-lustosa-hero.webp";
import hallPhoto from "@/public/images/salao.webp";

const ALT = "Lucas Lustosa, advogado criminalista, de terno preto e braços cruzados, iluminado por luz lateral";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-ink lg:min-h-[max(100svh,760px)]"
    >
      {/* Fundo: salão com feixe de luz, escurecido. Só no desktop (no mobile a própria foto já traz o ambiente). */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 hidden lg:block" data-parallax="0.12">
        <Image
          src={hallPhoto}
          alt=""
          fill
          sizes="(min-width: 1024px) 100vw, 0px"
          className="scale-110 object-cover object-[30%_center] opacity-60"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden lg:block bg-[radial-gradient(ellipse_70%_60%_at_68%_35%,rgb(184_137_74/0.16),transparent_70%),linear-gradient(to_bottom,rgb(5_5_5/0.35),rgb(5_5_5/0.2)_40%,#050505_96%)]"
      />

      {/*
        Foto: no mobile fica no topo, fundida ao preto por gradientes (mais barato de renderizar);
        no desktop fica à direita, fundida ao salão por mask-image.
      */}
      <div
        className="relative mx-auto h-[min(50svh,500px)] w-full max-w-[520px] lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:h-auto lg:w-[52%] lg:max-w-[940px]"
        data-parallax="0.06"
      >
        <div className="absolute inset-0" data-hero-photo>
          <Image
            src={heroPhoto}
            alt={ALT}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 52vw, (max-width: 520px) 100vw, 520px"
            className="hero-photo-mask object-cover object-[50%_12%] lg:object-[50%_18%]"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,#050505_0%,transparent_42%),linear-gradient(to_right,#050505_0%,transparent_16%,transparent_84%,#050505_100%)] lg:hidden"
        />
      </div>

      <div className="relative mx-auto flex max-w-[1440px] flex-col px-5 pb-32 sm:px-8 lg:min-h-[max(100svh,760px)] lg:justify-end lg:px-12 lg:pt-36 lg:pb-24">
        <div className="-mt-24 max-w-[46rem] lg:mt-0">
          <p className="eyebrow" data-hero>
            Advogado criminalista<span className="hidden sm:inline"> · Governador Valadares/MG</span>
          </p>

          <h1
            id="hero-title"
            data-hero-title
            className="mt-6 font-serif text-[clamp(3rem,7vw,6.4rem)] leading-[0.96] font-light tracking-[-0.02em] text-paper lg:w-[112%]"
          >
            Defesa criminal técnica, <em className="text-bronze-gradient pr-1 font-[family-name:var(--font-cormorant-italic)] font-normal">do inquérito</em> ao
            plenário do júri.
          </h1>

          <p data-hero className="mt-7 [--d:0.5s] max-w-[34rem] text-base leading-relaxed text-paper/80 sm:text-lg">
            Atuação em Tribunal do Júri, prisões, inquéritos, recursos e direito penal empresarial. Atendimento
            presencial em Governador Valadares e online em todo o Brasil.
          </p>

          <div data-hero className="mt-8 [--d:0.65s] flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-10">
            <WhatsappButton />
            <a href="#urgente" className={buttonVariants({ variant: "line", size: "xl" })}>
              Preso ou intimado? Veja o que fazer
              <ArrowDown aria-hidden="true" />
            </a>
          </div>
        </div>

        <ul
          data-hero
          className="mt-16 [--d:0.8s] hidden max-w-xl grid-cols-3 gap-6 border-t border-paper/10 pt-6 text-[0.78rem] leading-snug text-mute lg:grid"
        >
          <li>
            <span className="block font-serif text-2xl text-bronze-soft">Júri</span>
            Sustentação oral em plenário
          </li>
          <li>
            <span className="block font-serif text-2xl text-bronze-soft">Recursos</span>
            Tribunais e dosimetria da pena
          </li>
          <li>
            <span className="block font-serif text-2xl text-bronze-soft">Online</span>
            Atendimento em todo o Brasil
          </li>
        </ul>
      </div>
    </section>
  );
}
