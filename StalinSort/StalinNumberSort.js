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
  if (!Array.isArray(safeArr)) throw new Error(TypeError);

  /** @type K[] */
  const result = safeArr
    .map((value, index) => {
      if (index === 0) return value
      if (value < safeArr[index - 1]) return undefined
      return value
    })
    .filter((t) => typeof t !== "undefined");

  return result;
}
