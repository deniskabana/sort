/**
 * The most effective JavaScript sorting algorithm ever found on the internet.
 *
 * @template {number} K
 * @param {Iterable<K> | ArrayLike<K>} arr Array-like to sort.
 * @returns {K[]} Sorted array.
 */
export default function StalinNumberSort(arr) {
  /** @type number[] */
  const safeArr = Array.from(arr);
  if (!Array.isArray(safeArr)) throw new TypeError('Expected array-like input');

  /** @type K[] */
  const result = [];
  let max = -Infinity;
    
  for (const value of safeArr) {
    if (value >= max) {
      result.push(value);
      max = value;
    }
  }

  return result;
}
