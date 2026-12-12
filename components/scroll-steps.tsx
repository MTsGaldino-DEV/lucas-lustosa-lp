"use client";

import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/site";

const steps = [{ href: "#inicio", label: "Início" }, ...nav];

/**
 * Indicador de etapa da rolagem.
 * Desktop: trilho vertical à direita, um ponto por seção, linha preenchida conforme o progresso.
 * Mobile: barra fina no topo da tela.
 */
export function ScrollSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      ref.current?.style.setProperty("--p", String(max > 0 ? Math.min(scrollY / max, 1) : 0));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);

    // Seção ativa = a que cruza o meio da tela.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(steps.findIndex((s) => s.href === `#${e.target.id}`));
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    steps.forEach((s) => {
      const el = document.querySelector(s.href);
      if (el) io.observe(el);
    });

    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={ref} style={{ "--p": 0 } as React.CSSProperties}>
      {/* Mobile: barra no topo */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-(--p) bg-[linear-gradient(90deg,#8a6532,#d9a865)] lg:hidden"
      />

      {/* Desktop: trilho de etapas */}
      <nav
        aria-label="Etapas da página"
        className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 lg:block"
      >
        <div aria-hidden="true" className="absolute top-2 right-[5px] bottom-2 w-px bg-paper/15">
          <div className="h-full origin-top scale-y-(--p) bg-bronze" />
        </div>
        <ol className="relative flex flex-col gap-7">
          {steps.map((s, i) => {
            const on = i === active;
            const done = i < active;
            return (
              <li key={s.href}>
                <a
                  href={s.href}
                  aria-current={on ? "step" : undefined}
                  className="group relative flex items-center justify-end rounded-sm"
                >
                  {/* Rótulo só no hover/foco, com fundo, para não brigar com o texto da seção. */}
                  <span
                    className={`pointer-events-none absolute right-[calc(100%+0.75rem)] rounded-[3px] bg-ink-3 px-3 py-1.5 text-[0.72rem] tracking-[0.14em] whitespace-nowrap uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 ${
                      on ? "text-bronze-soft" : "text-paper/70"
                    }`}
                  >
                    {s.label}
                  </span>
                  <span
                    className={`block size-[11px] rounded-full border transition-colors duration-300 ${
                      on
                        ? "border-bronze bg-bronze shadow-[0_0_0_4px_rgb(184_137_74/0.2)]"
                        : done
                          ? "border-bronze bg-bronze/60"
                          : "border-paper/30 bg-ink"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
