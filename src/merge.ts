/** Merge two ascending arrays and one descending array without mutating inputs. */
export function merge(
  collection_1: readonly number[],
  collection_2: readonly number[],
  collection_3: readonly number[],
): number[] {
  let i = 0;
  let j = collection_2.length - 1;
  let k = 0;
  const result: number[] = [];
  const total = collection_1.length + collection_2.length + collection_3.length;

  while (result.length < total) {
    const a = i < collection_1.length ? collection_1[i]! : Infinity;
    const b = j >= 0 ? collection_2[j]! : Infinity;
    const c = k < collection_3.length ? collection_3[k]! : Infinity;
    if (i < collection_1.length && a <= b && a <= c) {
      result.push(a);
      i++;
    } else if (j >= 0 && b <= c) {
      result.push(b);
      j--;
    } else {
      result.push(c);
      k++;
    }
  }
  return result;
}
