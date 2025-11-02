import { test } from 'node:test';
import assert from 'node:assert';
import StalinNumberSort from './StalinNumberSort.js';

/** @param {number[]} arrToCheck Array to check */
function isInOrder(arrToCheck) {
  let accumulator = -Infinity;
  for (const value of arrToCheck) {
    if (value >= accumulator) {
      accumulator = value;
      continue;
    } else {
      return false;
    }
  }
  return true;
}

test('isInOrder handles sorted array', () => {
  const input = [1, 2, 5, 8, 9];
  assert(isInOrder(input));
});

test('isInOrder handles unsorted array', () => {
  const input = [5, 2, 8, 1, 9];
  assert(!isInOrder(input));
});

test('isInOrder handles negative numbers', () => {
  const input = [-5, 0, 5];
  assert(isInOrder(input));
});

test('sorts numbers in ascending order', () => {
  const input = [5, 2, 8, 1, 9];
  const result = StalinNumberSort(input);
  assert(isInOrder(result), result.toString());
});

test('handles empty array', () => {
  const result = StalinNumberSort([]);
  assert(isInOrder(result));
});

test('handles single element', () => {
  const result = StalinNumberSort([42]);
  assert(isInOrder(result));
});

test('handles negative numbers', () => {
  const input = [-5, 3, -1, 0, 2];
  const result = StalinNumberSort(input);
  assert(isInOrder(result), result.join(', '));
});

test('handles duplicates', () => {
  const input = [3, 1, 3, 2, 1];
  const result = StalinNumberSort(input);
  assert(isInOrder(result));
});
