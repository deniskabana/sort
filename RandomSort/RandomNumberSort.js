/**
 * Random sorting JavaScript algorithm. Most effective when `arr.length <= 1`.
 *
 * @template {number} K
 * @param {Iterable<K> | ArrayLike<K>} arr Array-like to sort.
 * @returns {K[]} Sorted array.
 */
export default function RandomNumberSort(arr) {
  /** @type number[] */
  const safeArr = Array.from(arr);
  if (!Array.isArray(safeArr)) throw new TypeError('Expected array-like input');

  /** @param {number[]} arrToCheck Array to check */
  function isInOrder(arrToCheck) {
    let accumulator = -Infinity;
    for (const value of arrToCheck) {
      if (value >= accumulator) {
        accumulator = value;
        continue;
      }
      return false;
    }
    return true;
  }

  while (!isInOrder(safeArr)) {
    /** @type [K] */
    const deletedValue = safeArr.splice(Math.floor(Math.random() * safeArr.length), 1);
    safeArr.unshift(deletedValue[0]);
  }

  return safeArr;
}
