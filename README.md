# MANTO — camisetas de futebol

Landing page conceitual de portfólio, desenhada no Figma e feita em React + TypeScript + Vite, com animações de scroll em GSAP.

A camisa é a foto real, recolorida no navegador. Ela gira com o scroll e muda na hora conforme a pessoa escolhe estampa, cores, nome e número no personalizador. No vestiário, a camisa fica no centro enquanto o fundo de cada lenda passa de lado. Entre uma lenda e outra ela gira e troca de kit, e a assinatura se escreve traço a traço embaixo dela.

O planejamento dessa estrutura está em `docs/plano-personalizador-e-vestiario.md`.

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
- **Camisa:**
  - `src/lib/jersey/` tem tudo dela: `design.ts` (estampas, cores, regras do nome), `paint.ts` (pinta a foto com a estampa escolhida) e `turn.ts` (vira frente/costas).
  - Os componentes são `src/components/JerseyCard.tsx` e `JerseyPhoto.tsx`.
  - Os kits das lendas ficam em `legends[].kit`, em `src/content.ts`.
- **Foto da camisa:** `camisa-frente-mapa.webp` e `camisa-costas-mapa.webp` saem das fotos `camisa-frente.webp` e `camisa-costas-lisa.webp` por `python3 tools/preparar_camisa.py` (precisa de `pip install pillow numpy scipy matplotlib`). Para trocar as fotos, rode de novo e ajuste os polígonos de acabamento no script, se precisar.
- **Assinaturas das lendas:** `src/signatures.ts` é gerado por `tools/gerar_assinaturas.py` (precisa de `pip install Hershey-Fonts`). Para trocar ou adicionar uma lenda, mude `NOMES` no script e rode de novo.
- **Vídeo das lendas:** preencha `video` em `legends` (MP4 curto, sem som). Vazio, aparece a foto.

## Publicar na Cloudflare Pages

1. No painel da Cloudflare: Workers & Pages → Create → Pages → Connect to Git e escolha este repositório.
2. Build command: `npm run build` · Build output directory: `dist`.
3. A versão do Node vem do arquivo `.node-version`. O arquivo `public/_headers` deixa os arquivos com hash em cache por um ano.

## Acessibilidade

Com `prefers-reduced-motion` ativado, nenhuma animação de scroll roda e as seções animadas viram blocos normais, com o mesmo conteúdo.
