import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand";
import { WhatsappIcon } from "@/components/icons";
import { nav, whatsappUrl } from "@/lib/site";

export function Header() {
  return (
    // absolute: fica sobre o topo do hero e sai com a rolagem (não acompanha a página).
    <header className="absolute inset-x-0 top-0 z-50 bg-[linear-gradient(to_bottom,rgb(5_5_5/0.85),rgb(5_5_5/0.4)_60%,transparent)]">
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <a href="#inicio" className="rounded-sm">
          <Logo id="logo-header" className="h-11 lg:h-12" />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[0.82rem] tracking-wide text-paper/75">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="rounded-sm py-2 transition-colors hover:text-bronze-soft">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-[3px] border border-bronze/50 px-4 py-2.5 text-[0.8rem] font-semibold tracking-wide text-bronze-soft transition-colors hover:border-bronze hover:bg-bronze hover:text-ink sm:inline-flex"
          >
            <WhatsappIcon className="size-4" />
            WhatsApp
            <span className="sr-only"> (abre em nova aba)</span>
          </a>

          {/* Menu mobile sem JS: <details> nativo. */}
          <details className="group relative lg:hidden">
            <summary
              className="flex size-11 cursor-pointer list-none items-center justify-center rounded-[3px] border border-paper/15 text-paper [&::-webkit-details-marker]:hidden"
              aria-label="Abrir menu"
            >
              <Menu className="size-5 group-open:hidden" aria-hidden="true" />
              <X className="hidden size-5 group-open:block" aria-hidden="true" />
            </summary>
            <nav
              aria-label="Menu"
              className="glass absolute top-[calc(100%+0.75rem)] right-0 w-[min(80vw,18rem)] rounded-[4px] p-2"
            >
              <ul>
                {nav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="block rounded-[3px] px-4 py-3 text-[0.95rem] text-paper/85 hover:bg-paper/5 hover:text-bronze-soft"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
