// Roda com `npm test` (Node 22.18+ executa TypeScript direto).
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { whatsappLink } from '../src/lib/whatsapp.ts'

test('codifica acentos, quebras de linha e & na mensagem do WhatsApp', () => {
  assert.equal(
    whatsappLink('5543999999999', 'Olá!\nAmanhã & às 9h'),
    'https://wa.me/5543999999999?text=Ol%C3%A1!%0AAmanh%C3%A3%20%26%20%C3%A0s%209h',
  )
})
