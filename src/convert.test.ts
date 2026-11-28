import test from 'node:test';
import assert from 'node:assert';
import { convertCelsius } from './convert';

test('25 C is 77 F', () => {
  assert.deepStrictEqual(convertCelsius('25'), { celsius: 25, fahrenheit: 77 });
});

test('rejects non-numbers', () => {
  assert.throws(() => convertCelsius('abc'));
  assert.throws(() => convertCelsius(null));
});