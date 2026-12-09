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
- Camisa (decisões em `docs/plano-personalizador-e-vestiario.md`):
  - É a foto real recolorida. Uma versão em three.js foi testada e recusada pelo cliente; não volte para 3D.
  - `src/lib/jersey/design.ts` é puro e testado em `tests/design.test.ts`.
  - `paint.ts` faz `cor × sombra` pixel a pixel a partir dos mapas.
  - `components/JerseyCard` gira com `[data-flip]` (scroll) e `[data-turn]` (pedidos, via `turn.ts`).
- O pedido (`Order` = design + tamanho) mora no `App`. O personalizador edita esse pedido, e o último armário mostra a camisa da pessoa.
- Gerados por script, não edite à mão:
  - `src/assets/images/camisa-*-mapa.webp` vêm de `tools/preparar_camisa.py`.
  - `src/signatures.ts` vem de `tools/gerar_assinaturas.py`.

## Regras de animação (não quebrar)

- Toda animação fica dentro de `useGSAP(..., { scope })` e de `gsap.matchMedia().add(MEDIA.motion, ...)`. Assim o cleanup é automático e nada roda com `prefers-reduced-motion`.
- `main.tsx` põe a classe `.motion` no `<html>` quando há animação. O CSS usa `:global(.motion)` para transformar as seções animadas em camadas sobrepostas; sem a classe, tudo vira blocos normais com o mesmo conteúdo. Ao mexer num hero, teste nos dois modos.
- Animar só `transform`, `opacity` e `clip-path`. Scroll lateral usa `ease: 'none'`.
- Medidas que dependem da fonte ou do tamanho da tela são funções (recalculadas no refresh do ScrollTrigger). `motion.ts` já chama `ScrollTrigger.refresh()` quando as fontes terminam de carregar.

## Pendências

- Trocar `brand.whatsapp` em `src/content.ts` pelo número real (hoje é `5500000000000`).
- Lendas, fotos e assinaturas são fictícias. Usar ídolos reais exige licença de direito de imagem (atleta, família ou clube).
- `legends[].video` está vazio: quando o cliente mandar os vídeos das lendas, é só preencher (até lá aparece a foto).
- As estampas aros, faixa e meio a meio são planas sobre a foto (só a listrada é a da foto). Se o cliente quiser mais realismo, fotografar a camisa lisa ajuda.

## Skills recomendadas no Claude Code

- Skills oficiais do GSAP: `npx skills add https://github.com/greensock/gsap-skills` (gsap-scrolltrigger, gsap-react, gsap-performance).
- O Thiago prefere o modo ponytail: a menor mudança que resolve por completo, sem abstração ou dependência que ninguém pediu.
