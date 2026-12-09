// Tudo que define a aparência de uma camisa, sem nenhuma dependência de three.js (dá para testar no Node).

export type Pattern = 'stripes' | 'hoops' | 'sash' | 'halves' | 'plain'
export type FontId = 'classic' | 'modern'

export type JerseyDesign = {
  pattern: Pattern
  /** Cor de fundo do tecido. */
  primary: string
  /** Cor das listras, da gola, dos punhos e da estampa. */
  secondary: string
  name: string
  number: string
  font: FontId
}

export const PATTERNS: readonly { id: Pattern; label: string }[] = [
  { id: 'stripes', label: 'Listrada' },
  { id: 'hoops', label: 'Aros' },
  { id: 'sash', label: 'Faixa' },
  { id: 'halves', label: 'Meio a meio' },
  { id: 'plain', label: 'Lisa' },
]

export const COLORS: readonly { label: string; hex: string }[] = [
  { label: 'Creme', hex: '#efe6d2' },
  { label: 'Branco', hex: '#f6f6f2' },
  { label: 'Vinho', hex: '#6b1524' },
  { label: 'Vermelho', hex: '#b3202e' },
  { label: 'Marinho', hex: '#0d2550' },
  { label: 'Azul', hex: '#1f4fb0' },
  { label: 'Celeste', hex: '#7fb3e0' },
  { label: 'Verde', hex: '#1f5c3f' },
  { label: 'Preto', hex: '#16171b' },
  { label: 'Dourado', hex: '#d4a03a' },
]

export const MAX_NAME = 14

/** Nome como vai na camisa: maiúsculo, só letras e espaço (sem espaço duplo), até MAX_NAME. */
export const sanitizeName = (raw: string) =>
  raw.toUpperCase().replace(/[^A-ZÀ-Ý ]/g, '').replace(/ {2,}/g, ' ').replace(/^ /, '').slice(0, MAX_NAME)

export const sanitizeNumber = (raw: string) => raw.replace(/\D/g, '').slice(0, 2)

/**
 * Tamanho de fonte para o texto caber na largura: `measured` é a largura medida no tamanho `base`.
 * É o que impede nomes longos de saírem da camisa: em vez de cortar, a estampa encolhe.
 */
export const fitFontSize = (base: number, measured: number, maxWidth: number) =>
  measured <= maxWidth ? base : (base * maxWidth) / measured
