// Todo o texto, preço e contato da página fica aqui. Para mudar a LP, comece por este arquivo.
import lenda1 from './assets/images/lenda-1.webp'
import lenda10 from './assets/images/lenda-10.webp'
import lenda9 from './assets/images/lenda-9.webp'
import torcida from './assets/images/torcida.webp'
import type { JerseyDesign } from './lib/jersey/design'
import type { Order } from './sections/Personalizer'
import { didaFreitas, titaRamos, zeMuralha } from './signatures'

export const brand = {
  name: 'MANTO',
  whatsapp: '5500000000000', // trocar pelo número real da loja (só dígitos, com DDI e DDD)
}

export const images = { torcida }

export const nav = [
  { label: 'Vestiário', href: '#vestiario' },
  { label: 'Personalizar', href: '#personalizar' },
  { label: 'Tamanhos', href: '#tamanhos' },
  { label: 'Trocas', href: '#como-funciona' },
]

export const hero = {
  words: ['VISTA O', 'MANTO'],
  lead: 'Camisas retrô e atuais com seu nome e número estampados na fonte original da época.',
  priceTag: 'R$ 249,90 com seu nome',
  hint: 'Retrô 1987 Listrada',
}

export const product = {
  name: 'Camisa MANTO personalizada',
  price: 249.9,
  installments: 3,
  sizes: ['P', 'M', 'G', 'GG', 'XGG'],
  fonts: [
    { id: 'classic', label: 'Clássica 1987' },
    { id: 'modern', label: 'Moderna' },
  ],
  defaults: {
    pattern: 'stripes', primary: '#efe6d2', secondary: '#6b1524', name: 'SOUZA', number: '10', font: 'classic', size: 'G',
  } satisfies Order,
} as const

export const benefits = ['Personalização inclusa', 'Frete grátis acima de R$ 299', 'Troca grátis em 30 dias', 'Envio em 24 horas']

/**
 * Lendas fictícias: nomes, fotos e assinaturas foram inventados para o portfólio.
 * Para usar ídolos reais é preciso licença de direito de imagem (atleta, família ou clube).
 * `kit` é a camisa 3D que aparece no armário (e vira um "kit pronto" no personalizador).
 * `video` fica vazio até existir um vídeo curto do jogador (MP4 sem som); até lá, aparece a foto.
 */
export const legends = [
  {
    name: 'Tita Ramos', number: '10', role: 'Camisa 10 do título de 1987', photo: lenda10, video: '', signature: titaRamos,
    story: 'Meia de toque curto e chute seco. Fez o gol do título aos 44 do segundo tempo e correu para a geral com a camisa listrada encharcada.',
    product: 'Retrô 87 Listrada', price: 249.9, cta: 'Quero a 10 de 87',
    kit: { pattern: 'stripes', primary: '#efe6d2', secondary: '#6b1524', name: 'TITA', number: '10', font: 'classic' } satisfies JerseyDesign,
  },
  {
    name: 'Zé Muralha', number: '1', role: 'Goleiro do time de 1978', photo: lenda1, video: '', signature: zeMuralha,
    story: 'Passou 11 jogos seguidos sem levar gol. A camisa verde de goleiro virou símbolo de uma defesa que ninguém atravessava.',
    product: 'Goleiro 78 Verde', price: 269.9, cta: 'Quero a 1 de 78',
    kit: { pattern: 'plain', primary: '#1f5c3f', secondary: '#efe6d2', name: 'MURALHA', number: '1', font: 'classic' } satisfies JerseyDesign,
  },
  {
    name: 'Dida Freitas', number: '9', role: 'Camisa 9 de 1994', photo: lenda9, video: '', signature: didaFreitas,
    story: 'Artilheiro de cabeça e faixa na testa. Marcou 31 gols na temporada e deixou o número 9 pesado para quem veio depois.',
    product: 'Retrô 94 Aros Azul', price: 249.9, cta: 'Quero a 9 de 94',
    kit: { pattern: 'hoops', primary: '#f6f6f2', secondary: '#1f4fb0', name: 'DIDA', number: '9', font: 'modern' } satisfies JerseyDesign,
  },
] as const

export const lastLocker = {
  title: 'A próxima lenda\né você.',
  text: 'Escolha qualquer modelo do vestiário e coloque seu nome e número com a fonte original da época. A personalização já está no preço.',
}

export const fans = {
  title: 'Camisa não é\nuniforme.\nÉ memória.',
  text: 'Cada modelo da MANTO lembra um jogo, uma arquibancada, um gol que ninguém esquece. A gente só costura.',
  imageAlt: 'Arquibancada lotada à noite, com sinalizadores e torcedores de braços erguidos',
}

export const howItWorks = {
  title: 'Sua camisa em\ntrês passos.',
  lead: 'Do clique à sua casa em poucos dias, com troca grátis se o tamanho não servir.',
  steps: [
    { title: 'Escolha o modelo', text: 'Retrôs, atuais e edições de treino, do P ao XGG.' },
    { title: 'Personalize', text: 'Nome e número com a fonte original da época, sem custo extra.' },
    { title: 'Receba em casa', text: 'Envio em até 3 dias úteis e troca grátis em 30 dias.' },
  ],
}

export const reviews = {
  title: 'Quem veste,\nrecomenda.',
  items: [
    { text: 'A estampa do nome ficou idêntica às camisas dos anos 80. Meu pai chorou quando abriu o presente.', name: 'Bruno C.' },
    { text: 'Tecido leve, costura caprichada e chegou em 4 dias. Já comprei a segunda.', name: 'Larissa V.' },
    { text: 'Pedi GG e ficou grande. Trocaram sem custo e sem burocracia nenhuma.', name: 'Thiago R.' },
  ],
}

export const sizeTable = {
  title: 'Acerte no\ntamanho.',
  text: 'Meça uma camisa que você já usa, deitada e esticada. Se ficar entre dois tamanhos, escolha o maior.',
  head: ['Tamanho', 'Largura (cm)', 'Comprimento (cm)'],
  rows: [['P', '50', '70'], ['M', '53', '72'], ['G', '56', '74'], ['GG', '59', '76'], ['XGG', '62', '78']],
}

export const cta = {
  title: 'Vista o manto\ndo seu jeito.',
  text: 'Escolha o modelo, coloque seu nome e receba em casa.',
  message: 'Oi! Quero tirar uma dúvida sobre as camisas da MANTO.',
}

export const footer = {
  columns: [
    { title: 'Loja', items: ['Vestiário', 'Personalizar', 'Tamanhos'] },
    { title: 'Ajuda', items: ['Trocas e devoluções', 'Prazos de entrega', 'WhatsApp'] },
    { title: 'Siga', items: ['Instagram', 'TikTok'] },
  ],
  legal: '© 2026 MANTO Camisas de Futebol. Projeto conceitual de portfólio. Modelos inspirados, sem vínculo com clubes.',
}
