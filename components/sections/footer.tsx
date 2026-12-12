import Link from "next/link";
import { Logo } from "@/components/brand";
import { addressLine, nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-paper/[0.06] bg-ink-2 pt-16 pb-12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Logo id="logo-footer" className="h-14" />
            {/* TODO: número da OAB e UF são obrigatórios (Provimento 205/2021). Preencher em lib/site.ts. */}
            <p className="mt-6 text-sm text-paper/85">
              {site.name} · {site.role} · <span className="text-bronze-soft">{site.oab}</span>
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-mute">{addressLine}</p>
          </div>

          <nav aria-label="Rodapé">
            <p className="text-[0.75rem] tracking-[0.2em] text-mute uppercase">Navegação</p>
            <ul className="mt-2 text-sm lg:mt-4">
              {nav.map((item) => (
                <li key={item.href}>
                  {/* py dá alvo de toque de ~40px no celular sem mudar o ritmo visual. */}
                  <a href={`/${item.href}`} className="inline-block py-2.5 text-paper/80 hover:text-bronze-soft lg:py-1">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/politica-de-privacidade" className="inline-block py-2.5 text-paper/80 hover:text-bronze-soft lg:py-1">
                  Política de privacidade
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="text-[0.75rem] tracking-[0.2em] text-mute uppercase">Aviso legal</p>
            <p className="mt-4 text-[0.82rem] leading-relaxed text-mute">
              Este site tem caráter exclusivamente informativo, em conformidade com o Código de Ética e Disciplina da
              OAB e o Provimento nº 205/2021 do Conselho Federal da OAB. O conteúdo publicado não constitui
              consultoria jurídica nem promessa de resultado. Cada caso exige análise individual.
            </p>
          </div>
        </div>

        <p className="mt-14 border-t border-paper/[0.06] pt-6 text-[0.78rem] text-mute/80">
          {/* Ano fixo: com cacheComponents, um ano dinâmico exigiria render dinâmico só para isso. */}
          {`© 2026 ${site.name}. Todos os direitos reservados.`}
        </p>
      </div>
    </footer>
  );
}
