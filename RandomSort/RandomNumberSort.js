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
  if (!Array.isArray(safeArr)) throw new Error(TypeError);

  /** @param {number[]} arrToCheck Array to check */
  function isInOrder(arrToCheck) {
    let accumulator = -Infinity;
    for (const value of arrToCheck) {
      if (value >= accumulator) continue;
      return false;
    }
    return true;
  }

  /** @type K[] */
  const result = [...safeArr];
  while (!isInOrder(result)) {
    /** @type [K] */
    const deletedValue = result.splice(Math.floor(Math.random() * result.length), 1);
    result.unshift(deletedValue);
  }

  return result;
}
