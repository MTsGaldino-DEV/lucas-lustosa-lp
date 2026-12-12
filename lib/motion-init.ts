import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Movimento da página, carregado por components/motion.tsx na primeira interação.
 * Só esconde o que ainda está abaixo da dobra, então nada pisca ao inicializar.
 * As seções são server components e marcam elementos com:
 *  data-split      título revelado linha a linha
 *  data-reveal     fade + translate ao entrar na tela
 *  data-parallax   deslocamento leve (fator)
 *  data-draw="x|y" linha que se desenha com o scroll
 * A intro do hero é CSS puro (globals.css). Com prefers-reduced-motion: reduce nada é animado.
 */
export function initMotion() {
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Lenis: único motor de rolagem suave, sincronizado com o ticker do GSAP.
    const lenis = new Lenis({ autoRaf: false, anchors: { offset: -24 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Títulos de seção, linha a linha. O split só acontece quando o título se aproxima da tela,
    // para não medir todos os títulos de uma vez na inicialização.
    gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return; // já visível: deixa como está
      gsap.set(el, { autoAlpha: 0 });
      ScrollTrigger.create({
        trigger: el,
        start: "top 95%",
        once: true,
        onEnter: () => {
          const split = SplitText.create(el, { type: "lines", mask: "lines" });
          gsap.set(el, { autoAlpha: 1 });
          gsap.from(split.lines, {
            yPercent: 105,
            duration: 1,
            stagger: 0.08,
            ease: "power3.out",
            onComplete: () => split.revert(), // volta ao texto corrido (quebra fluida no resize)
          });
        },
      });
    });

    // Blocos e cards.
    const below = gsap.utils
      .toArray<HTMLElement>("[data-reveal]")
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    gsap.set(below, { autoAlpha: 0, y: 28 });
    ScrollTrigger.batch(below, {
      start: "top 90%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", overwrite: true }),
    });

    // Parallax leve.
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      const f = Number(el.dataset.parallax) * 100;
      gsap.fromTo(
        el,
        { yPercent: -f / 2 },
        {
          yPercent: f / 2,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });

    // Linha bronze entre os passos.
    gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => {
      const prop = el.dataset.draw === "x" ? "scaleX" : "scaleY";
      gsap.fromTo(
        el,
        { [prop]: 0 },
        {
          [prop]: 1,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top 78%", end: "bottom 65%", scrub: 0.6 },
        },
      );
    });

    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  });

  return () => mm.revert();
}
