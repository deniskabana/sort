import { test } from 'node:test';
import assert from 'node:assert';
import AsyncNumberSort from './AsyncNumberSort.js';

test('sorts numbers in ascending order', async () => {
  const input = [5, 2, 8, 1, 9];
  const result = await AsyncNumberSort(input);
  assert.deepStrictEqual(result, [1, 2, 5, 8, 9]);
});

test('handles empty array', async () => {
  const result = await AsyncNumberSort([]);
  assert.deepStrictEqual(result, []);
});

test('handles single element', async () => {
  const result = await AsyncNumberSort([42]);
  assert.deepStrictEqual(result, [42]);
});

test('handles negative numbers', async () => {
  const input = [-5, 3, -1, 0, 2];
  const result = await AsyncNumberSort(input);
  assert.deepStrictEqual(result, [-5, -1, 0, 2, 3]);
});

test('handles duplicates', async () => {
  const input = [3, 1, 3, 2, 1];
  const result = await AsyncNumberSort(input);
  assert.deepStrictEqual(result, [1, 1, 2, 3, 3]);
});
