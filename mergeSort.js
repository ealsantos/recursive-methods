function mergeSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }

  const middleIndex = Math.floor(arr.length / 2);
  const left = arr.slice(0, middleIndex);
  const right = arr.slice(middleIndex);

  const leftOrdered = mergeSort(left);
  const rightOrdered = mergeSort(right);

  return merge(leftOrdered, rightOrdered);
}

function merge(a, b) {
  const result = [];

  while (a.length > 0 && b.length > 0) {
    if (a[0] < b[0]) {
      result.push(a.shift());
    } else {
      result.push(b.shift());
    }
  }

  return result.concat(a, b);
}