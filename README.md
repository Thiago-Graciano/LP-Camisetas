# MANTO — camisetas de futebol

Landing page conceitual de portfólio, desenhada no Figma e feita em React + TypeScript + Vite, com animações de scroll em GSAP.

A camisa gira em 3D (rotateY) e mostra as costas com o nome que a pessoa digita no personalizador. O vestiário é uma seção com scroll lateral, e a assinatura de cada lenda se desenha quando o armário chega.

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera a pasta dist/
npm run lint
npm test
```

## Onde mexer

- **Textos, preços, contato e imagens:** `src/content.ts`. Quase toda alteração começa e termina nesse arquivo.
- **Número do WhatsApp:** `brand.whatsapp` em `src/content.ts` (só dígitos, com DDI e DDD, ex.: `5543999999999`).
- **Cores e fontes:** variáveis no topo de `src/styles/global.css`.
- **Seções:** `src/sections/`, uma por arquivo, cada uma com seu CSS Module ao lado.
- **Animações:** ficam dentro do `useGSAP` de cada seção. As curvas de easing e o registro dos plugins estão em `src/lib/motion.ts`.

## Publicar na Cloudflare Pages

1. No painel da Cloudflare: Workers & Pages → Create → Pages → Connect to Git e escolha este repositório.
2. Build command: `npm run build` · Build output directory: `dist`.
3. A versão do Node vem do arquivo `.node-version`. O arquivo `public/_headers` deixa os arquivos com hash em cache por um ano.

## Acessibilidade

Com `prefers-reduced-motion` ativado, nenhuma animação de scroll roda e as seções animadas viram blocos normais, com o mesmo conteúdo.
