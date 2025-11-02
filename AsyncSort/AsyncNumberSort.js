/**
 * Asynchronous (promisified) JavaScript sorting algorithm.
 *
 * @template {number} K
 * @param {Iterable<K> | ArrayLike<K>} arr Array-like to sort.
 * @returns {Promise<K[]>} A promise for a sorted array. And a better future.
 */
export default async function AsyncNumberSort(arr) {
  /** @type number[] */
  const safeArr = Array.from(arr);
  if (!Array.isArray(safeArr)) throw new TypeError('Expected array-like input');

  /** @type K[] */
  const result = [];

  await Promise.all(safeArr.map((value) => {
    return new Promise((resolve) => setTimeout(() => {
      result.push(value);
      resolve();
    }, value));
  }));

  return result;
}
