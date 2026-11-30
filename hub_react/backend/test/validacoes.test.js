import { test } from 'node:test';
import assert from 'node:assert/strict';
import { senhaAtendePolitica, SENHA_MINIMA } from '../src/validacoes.js';

test('aceita senha com letras e números e tamanho mínimo', () => {
  assert.equal(senhaAtendePolitica('tinto2026'), true);
});

test('recusa senha só com letras (Issue #3)', () => {
  assert.equal(senhaAtendePolitica('somenteletras'), false);
});

test('recusa senha só com números (Issue #3)', () => {
  assert.equal(senhaAtendePolitica('12345678'), false);
});

test(`recusa senha com menos de ${SENHA_MINIMA} caracteres`, () => {
  assert.equal(senhaAtendePolitica('ab1'), false);
});

test('recusa senha vazia ou ausente', () => {
  assert.equal(senhaAtendePolitica(''), false);
  assert.equal(senhaAtendePolitica(undefined), false);
});
