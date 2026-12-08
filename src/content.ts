// Todo o texto, preço e contato da página fica aqui. Para mudar a LP, comece por este arquivo.
import costasLisa from './assets/images/camisa-costas-lisa.webp'
import costas from './assets/images/camisa-costas.webp'
import frente from './assets/images/camisa-frente.webp'
import lenda1 from './assets/images/lenda-1.webp'
import lenda10 from './assets/images/lenda-10.webp'
import lenda9 from './assets/images/lenda-9.webp'
import torcida from './assets/images/torcida.webp'

export const brand = {
  name: 'MANTO',
  whatsapp: '5500000000000', // trocar pelo número real da loja (só dígitos, com DDI e DDD)
}

export const images = { frente, costas, costasLisa, torcida }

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
  model: 'Retrô 1987 Listrada',
}

export const product = {
  name: 'Retrô 1987 Listrada',
  price: 249.9,
  installments: 3,
  sizes: ['P', 'M', 'G', 'GG', 'XGG'],
  fonts: [
    { id: 'classic', label: 'Clássica 1987' },
    { id: 'modern', label: 'Moderna' },
  ],
  maxName: 12,
  defaults: { name: 'SOUZA', number: '10', size: 'G', font: 'classic' },
}

export const benefits = ['Personalização inclusa', 'Frete grátis acima de R$ 299', 'Troca grátis em 30 dias', 'Envio em 24 horas']

/**
 * Lendas fictícias: nomes, fotos e assinaturas foram inventados para o portfólio.
 * Para usar ídolos reais é preciso licença de direito de imagem (atleta, família ou clube).
 * `signature` é o traço da assinatura (path SVG) e `viewBox` a área dele.
 */
export const legends = [
  {
    name: 'Tita Ramos', number: '10', role: 'Camisa 10 do título de 1987', photo: lenda10,
    story: 'Meia de toque curto e chute seco. Fez o gol do título aos 44 do segundo tempo e correu para a geral com a camisa listrada encharcada.',
    product: 'Retrô 87 Listrada', price: 249.9, cta: 'Quero a 10 de 87', hue: '',
    viewBox: '-4 -7 340 142',
    signature: 'M 32.4 106.5 C 28.2 99.9 8.5 83.0 7.0 67.1 C 5.4 51.2 12.7 22.3 23.2 11.5 C 33.6 0.7 59.4 -2.8 69.5 2.2 C 79.6 7.2 86.5 29.2 83.4 41.6 C 80.3 54.0 61.8 67.5 51.0 76.4 C 40.2 85.3 14.7 92.6 18.5 94.9 C 22.4 97.2 61.4 96.2 74.2 90.3 C 86.9 84.4 89.6 59.2 95.0 59.2 C 100.5 59.2 103.1 96.7 106.6 90.3 C 110.1 83.9 115.1 22.3 115.9 21.1 C 116.7 20.0 109.7 71.9 111.2 83.3 C 112.7 94.8 120.5 94.0 125.1 90.3 C 129.8 86.6 134.7 61.2 139.0 61.2 C 143.3 61.2 146.8 79.6 150.6 90.3 C 154.4 100.9 161.4 123.1 162.2 125.0 C 163.0 127.0 153.8 109.2 155.3 101.9 C 156.8 94.6 166.8 88.2 171.5 81.0 C 176.1 73.8 179.2 56.9 183.1 58.5 C 186.9 60.0 190.8 91.8 194.7 90.3 C 198.5 88.8 202.4 49.2 206.2 49.2 C 210.1 49.2 214.0 89.2 217.8 90.3 C 221.6 91.3 225.6 55.2 229.4 55.2 C 233.2 55.2 237.2 78.6 241.0 90.3 C 244.8 102.0 251.8 123.1 252.6 125.0 C 253.4 127.0 244.1 109.2 245.6 101.9 C 247.1 94.6 254.6 86.5 261.9 81.0 C 269.2 75.6 281.5 66.3 289.7 69.4 C 297.8 72.6 331.9 90.3 310.5 99.6 C 289.1 108.8 202.8 120.1 161.2 125.0 C 119.6 130.0 87.7 130.5 60.8 129.7 C 33.9 128.9 10.2 121.9 0 120.4',
  },
  {
    name: 'Zé Muralha', number: '1', role: 'Goleiro do time de 1978', photo: lenda1,
    story: 'Passou 11 jogos seguidos sem levar gol. A camisa de manga comprida virou símbolo de uma defesa que ninguém atravessava.',
    product: 'Goleiro 78 Manga Longa', price: 269.9, cta: 'Quero a 1 de 78', hue: '#2e6b4f',
    viewBox: '-4 -7 368 142',
    signature: 'M 32.4 106.5 C 28.2 99.9 8.5 83.0 7.0 67.1 C 5.4 51.2 12.7 22.3 23.2 11.5 C 33.6 0.7 59.4 -2.8 69.5 2.2 C 79.6 7.2 86.5 29.2 83.4 41.6 C 80.3 54.0 61.8 67.5 51.0 76.4 C 40.2 85.3 14.7 92.6 18.5 94.9 C 22.4 97.2 61.4 98.4 74.2 90.3 C 86.9 82.2 89.6 46.6 95.0 46.6 C 100.5 46.6 102.8 89.8 106.6 90.3 C 110.4 90.8 114.4 49.4 118.2 49.4 C 122.0 49.4 125.9 90.6 129.8 90.3 C 133.6 89.9 137.5 47.2 141.4 47.2 C 145.2 47.2 149.1 89.5 152.9 90.3 C 156.8 91.1 160.7 52.1 164.5 52.1 C 168.3 52.1 172.3 90.6 176.1 90.3 C 179.9 89.9 183.9 50.1 187.7 50.1 C 191.5 50.1 195.8 97.1 199.3 90.3 C 202.8 83.5 207.7 10.3 208.6 9.2 C 209.4 8.0 202.4 69.8 203.9 83.3 C 205.4 96.9 213.2 83.3 217.8 90.3 C 222.5 97.2 230.6 123.1 231.7 125.0 C 232.9 127.0 223.3 109.2 224.8 101.9 C 226.3 94.6 236.4 88.3 241.0 81.0 C 245.6 73.7 248.8 56.3 252.6 58.0 C 256.4 59.5 260.3 91.8 264.2 90.3 C 268.0 88.8 271.9 49.0 275.8 49.0 C 279.6 49.0 280.7 86.9 287.3 90.3 C 293.9 93.6 307.0 67.9 315.1 69.4 C 323.3 70.9 359.1 90.3 336.0 99.6 C 312.9 108.8 221.8 120.1 176.9 125.0 C 132.2 130.0 96.7 130.5 67.2 129.7 C 37.7 128.9 11.2 121.9 0 120.4',
  },
  {
    name: 'Dida Freitas', number: '9', role: 'Camisa 9 de 1994', photo: lenda9,
    story: 'Artilheiro de cabeça e faixa na testa. Marcou 31 gols na temporada e deixou o número 9 pesado para quem veio depois.',
    product: 'Retrô 94 Listrada Azul', price: 249.9, cta: 'Quero a 9 de 94', hue: '#1f4fb0',
    viewBox: '-4 -7 318 142',
    signature: 'M 32.4 106.5 C 28.2 99.9 8.5 83.0 7.0 67.1 C 5.4 51.2 12.7 22.3 23.2 11.5 C 33.6 0.7 59.4 -2.8 69.5 2.2 C 79.6 7.2 86.5 29.2 83.4 41.6 C 80.3 54.0 61.8 67.5 51.0 76.4 C 40.2 85.3 14.7 92.6 18.5 94.9 C 22.4 97.2 61.4 97.2 74.2 90.3 C 86.9 83.3 89.6 53.3 95.0 53.3 C 100.5 53.3 102.8 91.1 106.6 90.3 C 110.4 89.5 114.4 48.2 118.2 48.2 C 122.0 48.2 125.9 90.6 129.8 90.3 C 133.6 89.9 137.5 46.3 141.4 46.3 C 145.2 46.3 149.1 89.1 152.9 90.3 C 156.8 91.4 160.7 53.6 164.5 53.6 C 168.3 53.6 172.6 97.5 176.1 90.3 C 179.6 83.1 184.6 11.7 185.4 10.6 C 186.2 9.4 179.2 70.0 180.7 83.3 C 182.3 96.7 190.0 95.0 194.7 90.3 C 199.3 85.5 204.3 54.9 208.6 54.9 C 212.8 54.9 216.3 78.6 220.1 90.3 C 224.0 102.0 230.9 123.1 231.7 125.0 C 232.5 127.0 223.3 109.2 224.8 101.9 C 226.3 94.6 233.7 86.5 241.0 81.0 C 248.3 75.6 260.7 66.3 268.8 69.4 C 276.9 72.6 309.7 90.3 289.7 99.6 C 269.6 108.8 187.2 120.1 148.2 125.0 C 109.3 130.0 80.3 130.5 55.6 129.7 C 30.9 128.9 9.3 121.9 0 120.4',
  },
]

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
