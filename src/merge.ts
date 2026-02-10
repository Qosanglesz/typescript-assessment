export function merge(
  collection_1: number[], // collection_1 - Array sorted in ascending order (min to max)
  collection_2: number[], // collection_2 - Array sorted in descending order (max to min)
  collection_3: number[]  // collection_3 - Array sorted in ascending order (min to max)
): number[] {
  // Edge Case
  if (collection_1.length === 0 && collection_2.length === 0 && collection_3.length === 0) {
    return [];
  }

  let i = 0; // pointer for collection_1 (left)
  let j = collection_2.length - 1; // pointer for collection_2 (right)
  let k = 0; // pointer for collection_3 (left)

  const result: number[] = [];

  while (i < collection_1.length || j >= 0 || k < collection_3.length) {
    
    // get value from each array (use Infinity to avoid error when array is exhausted)
    const val1 = i < collection_1.length ? collection_1[i] : Infinity;
    const val2 = j >= 0 ? collection_2[j] : Infinity;
    const val3 = k < collection_3.length ? collection_3[k] : Infinity;

    // if val1 smallest
    if (val1 <= val2 && val1 <= val3) {
      result.push(val1);
      i++;
    // if val2 smallest
    } else if (val2 <= val1 && val2 <= val3) {
      result.push(val2);
      j--;
    // if val3 smallest
    } else {
      result.push(val3);
      k++;
    }
  }

  return result;
}
