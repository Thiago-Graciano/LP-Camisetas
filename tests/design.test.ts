import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fitFontSize, MAX_NAME, sanitizeName, sanitizeNumber } from '../src/lib/jersey/design.ts'

test('nome vira maiúsculo, sem números nem espaço duplo, e respeita o limite', () => {
  assert.equal(sanitizeName('joão  da silva 10'), 'JOÃO DA SILVA ')
  assert.equal(sanitizeName(' ana'), 'ANA')
  assert.equal(sanitizeName('a'.repeat(30)).length, MAX_NAME)
})

test('número fica com até dois dígitos', () => {
  assert.equal(sanitizeNumber('1a0b7'), '10')
})

test('nome longo encolhe para caber; nome curto mantém o tamanho', () => {
  assert.equal(fitFontSize(40, 200, 300), 40)
  assert.equal(fitFontSize(40, 600, 300), 20)
})
