"use client";

import { Play, X } from "lucide-react";
import { useRef, useState } from "react";
import { InstagramIcon } from "@/components/icons";
import { site } from "@/lib/site";

export type Reel = {
  tag: string;
  titulo: string;
  /** Código do reel na URL: instagram.com/reel/<código>/ . Sem ele, o card abre o perfil. */
  reel?: string;
};

/**
 * Cards verticais (9:16) no formato de reels.
 * Com código: abre o player oficial do Instagram num <dialog>, sem sair do site.
 * O iframe só carrega no clique (o embed pesa ~1 MB e coloca cookies do Instagram).
 */
export function Reels({ items }: { items: Reel[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Reel | null>(null);

  const show = (r: Reel) => {
    setOpen(r);
    dialog.current?.showModal();
  };

  return (
    <>
      {/* Mobile: carrossel com scroll-snap nativo. Desktop: os 6 numa linha. */}
      {/* relative: segura os sr-only (position:absolute) dentro do scroller; sem isso a página estoura na horizontal. */}
      <ul className="relative -mx-5 mt-12 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mt-14 sm:gap-4 lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0 lg:pb-0">
        {items.map((r) => {
          const inner = (
            <>
              <span className="flex items-center justify-between text-[0.66rem] font-semibold tracking-[0.22em] text-bronze-soft uppercase">
                {r.tag}
                <InstagramIcon className="size-4 text-paper/60" />
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-0 m-auto flex size-14 items-center justify-center rounded-full border border-paper/25 bg-ink/40 backdrop-blur-sm transition-[scale,border-color,background-color] duration-500 group-hover:scale-110 group-hover:border-bronze group-hover:bg-bronze/20"
              >
                <Play className="size-5 translate-x-px fill-paper text-paper" />
              </span>
              <span className="block font-serif text-[1.4rem] leading-tight text-paper">{r.titulo}</span>
            </>
          );
          const card =
            "group relative flex aspect-[9/16] h-full w-full flex-col justify-between overflow-hidden rounded-[6px] border border-paper/10 bg-[radial-gradient(ellipse_at_50%_0%,rgb(184_137_74/0.28),transparent_65%),linear-gradient(180deg,#141413,#050505)] p-5 text-left transition-[border-color,translate] duration-500 hover:-translate-y-1 hover:border-bronze/50";

          return (
            <li key={r.titulo} data-reveal className="w-[62%] shrink-0 snap-start sm:w-[40%] lg:w-auto">
              {r.reel ? (
                <button type="button" onClick={() => show(r)} className={card}>
                  {inner}
                  <span className="sr-only"> (assistir ao vídeo)</span>
                </button>
              ) : (
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className={card}>
                  {inner}
                  <span className="sr-only"> (abre o Instagram em nova aba)</span>
                </a>
              )}
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        // Clique fora do conteúdo (no backdrop) fecha.
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        aria-label={open?.titulo}
        data-lenis-prevent
        className="m-auto w-[min(92vw,400px)] overflow-visible bg-transparent p-0 backdrop:bg-ink/85 backdrop:backdrop-blur-sm"
      >
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Fechar vídeo"
          className="absolute -top-12 right-0 flex size-10 items-center justify-center rounded-full border border-paper/20 text-paper hover:border-bronze hover:text-bronze-soft"
        >
          <X className="size-5" />
        </button>
        {open?.reel && (
          <iframe
            src={`https://www.instagram.com/reel/${open.reel}/embed/`}
            title={open.titulo}
            allow="autoplay; encrypted-media; picture-in-picture"
            className="h-[min(80vh,720px)] w-full rounded-[6px] bg-paper"
          />
        )}
      </dialog>
    </>
  );
}
