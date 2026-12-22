function fibs(n) {
  const sequence = [0, 1];

  if (n <= 0) {
    return [];
  } else if (n === 1) {
    return [sequence[0]];
  } else if (n === 2) {
    return sequence;
  }

  while (n > sequence.length) {
    const lastIndex = sequence.length - 1;
    const secondLastIndex = sequence.length - 2;
    const nextValue = sequence[lastIndex] + sequence[secondLastIndex];
    sequence.push(nextValue);
  }

  return sequence;
}

function fibsRec(n) {
  if (n <= 0) {
    return [];
  } else if (n === 1) {
    return [0];
  } else if (n === 2) {
    return [0, 1];
  }

  const sequence = fibsRec(n - 1);
  const nextValue =
    sequence[sequence.length - 1] + sequence[sequence.length - 2];
  sequence.push(nextValue);
  return sequence;
}