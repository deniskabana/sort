import { test } from 'node:test';
import assert from 'node:assert';
import RandomNumberSort from './RandomNumberSort.js';

test('sorts numbers in ascending order', () => {
  const input = [5, 2, 8, 1, 9];
  const result = RandomNumberSort(input);
  assert.deepStrictEqual(result, [1, 2, 5, 8, 9]);
});

test('handles empty array', () => {
  const result = RandomNumberSort([]);
  assert.deepStrictEqual(result, []);
});

test('handles single element', () => {
  const result = RandomNumberSort([42]);
  assert.deepStrictEqual(result, [42]);
});

test('handles negative numbers', () => {
  const input = [-5, 3, -1, 0, 2];
  const result = RandomNumberSort(input);
  assert.deepStrictEqual(result, [-5, -1, 0, 2, 3]);
});

test('handles duplicates', () => {
  const input = [3, 1, 3, 2, 1];
  const result = RandomNumberSort(input);
  assert.deepStrictEqual(result, [1, 1, 2, 3, 3]);
});
