# LP-Camisetas

Landing page conceitual para o portfólio do Thiago, para mostrar ao dono de uma agência que vende LPs. Marca, pessoas, depoimentos e números são fictícios; o rodapé diz "Projeto conceitual de portfólio" e isso deve ficar.

- Design de referência (Figma): https://www.figma.com/design/LVyxMaPDeGf0zb2FIANEOP
  O arquivo tem a LP desktop, um frame com a animação do hero (dá play), o storyboard do scroll e um quadro "Specs da animação" com os valores usados aqui.
- Deploy previsto: Cloudflare Pages (build `npm run build`, saída `dist`). Só front-end, sem back-end.

## Stack

React 19 + TypeScript + Vite 8, GSAP 3 (ScrollTrigger, CustomEase, `@gsap/react`), Lenis para scroll suave, CSS Modules, fontes via Fontsource. Lint com oxlint. Teste com `node --test`.

## Comandos

`npm run dev` · `npm run build` (roda `tsc -b` antes) · `npm run lint` · `npm test`

## Arquitetura e convenções

- `src/content.ts` é a fonte única de texto, preço, contato e imagens. Componentes não têm texto de conteúdo fixo.
- `src/sections/`: uma seção por arquivo, na ordem em que aparece em `App.tsx`, cada uma com seu `.module.css`.
- `src/components/`: peças usadas em mais de um lugar (Nav, Footer, SectionHead e afins).
- `src/lib/motion.ts`: registra os plugins do GSAP e as curvas `zoom` (0.7,0,0.2,1) e `enter` (0.16,1,0.3,1). Importe `gsap`, `useGSAP` e `MEDIA` daqui, nunca direto de `gsap`.
- `src/lib/useSmoothScroll.ts`: Lenis ligado ao ticker do GSAP. `src/lib/whatsapp.ts`: link do WhatsApp com mensagem pronta (é o "back-end" das LPs).
- Cores, fontes e espaçamentos são variáveis CSS no topo de `src/styles/global.css`.

## Regras de animação (não quebrar)

- Toda animação fica dentro de `useGSAP(..., { scope })` e de `gsap.matchMedia().add(MEDIA.motion, ...)`. Assim o cleanup é automático e nada roda com `prefers-reduced-motion`.
- `main.tsx` põe a classe `.motion` no `<html>` quando há animação. O CSS usa `:global(.motion)` para transformar as seções animadas em camadas sobrepostas; sem a classe, tudo vira blocos normais com o mesmo conteúdo. Ao mexer num hero, teste nos dois modos.
- Animar só `transform`, `opacity` e `clip-path`. Scroll lateral usa `ease: 'none'`.
- Medidas que dependem da fonte ou do tamanho da tela são funções (recalculadas no refresh do ScrollTrigger). `motion.ts` já chama `ScrollTrigger.refresh()` quando as fontes terminam de carregar.

## Pendências

- Trocar `brand.whatsapp` em `src/content.ts` pelo número real (hoje é `5500000000000`).
- Lendas, fotos e assinaturas são fictícias. Usar ídolos reais exige licença de direito de imagem (atleta, família ou clube).
- O preview do personalizador escreve o nome sobre `camisa-costas-lisa.webp`. Se trocar a foto da camisa, reajuste `top` de `.name` e `.number` em `src/components/Jersey.module.css`.

## Skills recomendadas no Claude Code

- Skills oficiais do GSAP: `npx skills add https://github.com/greensock/gsap-skills` (gsap-scrolltrigger, gsap-react, gsap-performance).
- O Thiago prefere o modo ponytail: a menor mudança que resolve por completo, sem abstração ou dependência que ninguém pediu.
