"use client";

import { useEffect } from "react";

const TRIGGERS = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"] as const;

/**
 * Carrega GSAP + ScrollTrigger + SplitText + Lenis na primeira interação do usuário,
 * fora do carregamento inicial. A intro do hero é CSS e não depende disto.
 */
export function Motion() {
  useEffect(() => {
    // Fecha o menu mobile (<details>) ao escolher um link.
    const closeMenu = (e: MouseEvent) => {
      const target = e.target as Element;
      const details = target.closest("details");
      if (details && target.closest("a")) details.open = false;
    };
    document.addEventListener("click", closeMenu);

    // Botão flutuante de WhatsApp: escondido enquanto o hero, o contato ou o rodapé (que já têm CTA) estão na tela.
    const bar = document.getElementById("wa-float");
    const zones = [
      document.getElementById("inicio"),
      document.getElementById("contato"),
      document.querySelector("footer"),
    ].filter(Boolean) as Element[];
    const inView = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
      if (!bar) return;
      const hide = inView.size > 0;
      bar.dataset.hidden = String(hide);
      bar.inert = hide;
    });
    zones.forEach((z) => io.observe(z));

    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const start = () => {
      TRIGGERS.forEach((t) => window.removeEventListener(t, start));
      import("@/lib/motion-init").then(({ initMotion }) => {
        if (!cancelled) cleanup = initMotion();
      });
    };
    TRIGGERS.forEach((t) => window.addEventListener(t, start, { once: true, passive: true }));

    return () => {
      cancelled = true;
      TRIGGERS.forEach((t) => window.removeEventListener(t, start));
      cleanup?.();
      document.removeEventListener("click", closeMenu);
      io.disconnect();
    };
  }, []);

  return null;
}
