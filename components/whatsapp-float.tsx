import { WhatsappIcon } from "@/components/icons";
import { whatsappUrl } from "@/lib/site";

/**
 * Botão redondo flutuante no canto inferior direito, em todas as larguras.
 * Começa escondido: components/motion.tsx liga data-hidden=false quando o hero (que já tem o CTA)
 * sai da tela, e volta a esconder sobre o contato e o rodapé.
 */
export function WhatsappFloat() {
  return (
    <a
      id="wa-float"
      data-hidden="true"
      inert
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com o Lucas no WhatsApp (abre em nova aba)"
      className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex size-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#d9a865_0%,#b8894a_50%,#8a6532_100%)] text-ink shadow-[0_12px_32px_-8px_rgb(0_0_0/0.85)] transition-[opacity,translate,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)] data-[hidden=true]:pointer-events-none data-[hidden=true]:translate-y-3 data-[hidden=true]:scale-90 data-[hidden=true]:opacity-0 motion-reduce:transition-none sm:right-6 sm:bottom-6 lg:size-15"
    >
      <WhatsappIcon className="size-7" />
      <span className="pointer-events-none absolute right-[calc(100%+0.75rem)] hidden rounded-[3px] bg-ink-3 px-3 py-2 text-[0.8rem] whitespace-nowrap text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 lg:block">
        Falar no WhatsApp
      </span>
    </a>
  );
}
