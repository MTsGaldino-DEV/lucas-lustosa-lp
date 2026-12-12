# Lucas Lustosa | Advogado Criminalista — landing page

Next.js 16 (App Router) · TypeScript · Tailwind 4 · shadcn/ui · GSAP (ScrollTrigger + SplitText) · Lenis.

## Rodar

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start   # produção
npm run images       # regenera public/images e public/og-image.jpg a partir de ./image (originais intocados)
```

Defina `NEXT_PUBLIC_SITE_URL` (ex.: `https://www.dominio.com.br`) antes do deploy: é usado em metadata, Open Graph, sitemap, robots e schema.org.

## Estrutura

- `app/` — layout (fontes, SEO), página, `politica-de-privacidade`, `sitemap.ts`, `robots.ts`, `icon.svg`
- `components/sections/` — uma seção por arquivo, na ordem da página
- `components/ui/button.tsx` — shadcn, com variantes `bronze` e `line`
- `components/motion.tsx` + `lib/motion-init.ts` — GSAP/Lenis carregados na primeira interação; intro do hero em CSS
- `lib/site.ts` — **todos os dados do cliente** (OAB, WhatsApp, e-mail, telefone, endereço)

## Pendências (TODO)

| Item | Onde |
| --- | --- |
| Número da OAB e UF (obrigatório) | `lib/site.ts` → `oab` |
| E-mail profissional | `lib/site.ts` → `email` |
| Telefone fixo | `lib/site.ts` → `phone` |
| Número do WhatsApp (para mensagem pré-preenchida) | `lib/site.ts` → `whatsapp.number` |
| Logo branca (`image/logo-branca.png` não existe; usando logo tipográfica) | `components/brand.tsx` → `Logo` |
| Nova foto para a seção "Sobre" | `components/sections/sobre.tsx` |
| Bio longa e formação acadêmica | `components/sections/sobre.tsx` |
| Confirmar participação na OAB Governador Valadares | `components/sections/sobre.tsx` |
| Horário de atendimento | `components/sections/contato.tsx` |
| Links dos posts do Instagram (hoje apontam para o perfil) | `components/sections/conteudo.tsx` |
| Domínio final | `NEXT_PUBLIC_SITE_URL` |
| Revisão da política de privacidade | `app/politica-de-privacidade/page.tsx` |
