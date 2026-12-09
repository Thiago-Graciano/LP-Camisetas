# Plano: personalizador completo e vestiário novo

## Feedback que motivou a mudança (dez/2026)

1. O personalizador só trocava nome, número e fonte. Faltava cor e estampa, e nomes longos saíam da camisa.
2. No vestiário as assinaturas surgiam do nada, e a camisa (o produto) aparecia pequena no canto.
3. Rascunho pedido: camisa no centro, fundo com a foto (ou vídeo) do jogador e a assinatura embaixo, sobre uma faixa com blur.

Uma camisa 3D em three.js chegou a ser feita e foi descartada: ficou artificial perto da foto. A decisão final foi manter a foto real da camisa e recolorir essa foto.

## Decisões

### 1. A camisa é a foto real, recolorida no navegador

`tools/preparar_camisa.py` transforma cada foto (frente e costas) num "mapa" com quatro canais:

| Canal | O que guarda |
|---|---|
| Sombra | Dobras, costuras e textura do tecido, já sem a cor das listras |
| Listras | As listras originais da foto |
| Acabamentos | Gola, punhos, carcela, escudo e pala |
| Recorte | A forma da camisa (o fundo vira transparente) |

`src/lib/jersey/paint.ts` faz a conta `cor escolhida × sombra` pixel a pixel. As dobras continuam as da foto, em qualquer cor e estampa:

- **Listrada:** usa as listras da própria foto. Com as cores originais, sai idêntica à foto.
- **Aros, faixa, meio a meio e lisa:** são desenhadas por cima do corpo da camisa.
- **Gola, punhos e escudo:** só trocam de cor.
- **Nome e número:** são estampados antes da sombra, então seguem as dobras do tecido.

### 2. Giro frente/costas com duas camadas

`components/JerseyCard` tem dois lados (canvas) e duas camadas de rotateY:

- `[data-flip]`: animada pelo scroll (GSAP).
- `[data-turn]`: animada por pedidos. Ao mexer no nome, a camisa vira de costas; ao mexer na cor, vira de frente.

`lib/jersey/turn.ts` soma as duas para achar o caminho mais curto.

### 3. Personalizador

- Abas "Modelo" (estampa, cor principal e cor de detalhe) e "Nome e número".
- Kits prontos das lendas.
- O nome encolhe para caber entre os ombros (`fitFontSize`), então nunca sai da camisa.
- O pedido no WhatsApp leva todas as escolhas.
- O pedido mora no `App`, porque o último armário mostra a camisa da própria pessoa.

### 4. Vestiário (como no rascunho)

- A seção fica fixada e o fundo de cada lenda (foto com zoom lento, ou vídeo se `video` estiver preenchido) anda de lado.
- Uma camisa fica parada no centro, mostrando as costas da lenda (nome e número).
- Entre uma lenda e outra ela dá um giro inteiro e troca de kit quando está de lado, sem corte visível.
- A assinatura se escreve traço a traço embaixo da camisa, sobre uma faixa com blur. Ela é gerada por `tools/gerar_assinaturas.py`.
- Sem animação (reduced motion), as cenas ficam empilhadas com a assinatura pronta.

## Limites

- As estampas novas (aros, faixa, meio a meio) são planas sobre a foto. As dobras vêm da sombra, mas o desenho não acompanha a curvatura do tecido como as listras originais.
- O vídeo das lendas depende do cliente.
