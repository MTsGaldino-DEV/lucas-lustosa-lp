import { LogoMark } from "@/components/logo";

/**
 * Tela de abertura com a logo animada (CSS puro, ~2,2s; estilos em globals.css, blocos "Preloader" e "Logo animada").
 * Aparece uma vez por sessão: o script marca <html class="pre-seen"> nas visitas seguintes,
 * antes de o preloader ser pintado. Com prefers-reduced-motion: reduce não aparece.
 */
const seenScript = `try{if(sessionStorage.getItem("ll-pre"))document.documentElement.classList.add("pre-seen");else sessionStorage.setItem("ll-pre","1")}catch(e){}`;

export function Preloader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: seenScript }} />
      <div className="preloader" aria-hidden="true">
        <div className="pre-logo">
          <LogoMark id="logo-pre" animated title={null} className="w-[min(80vw,380px)] text-paper" />
        </div>
      </div>
    </>
  );
}
