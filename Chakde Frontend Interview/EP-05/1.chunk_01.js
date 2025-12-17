function chunks(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    const chunk = arr.slice(i, i + size);
    result.push(chunk);
  }
  return result;
}

console.log(chunks([1, 2, 3, 4, 5], 1));
console.log(chunks([1, 2, 3, 4, 5], 2));
console.log(chunks([1, 2, 3, 4, 5], 3));
console.log(chunks([1, 2, 3, 4, 5], 4));
console.log(chunks([1, 2, 3, 4, 5], 5));
