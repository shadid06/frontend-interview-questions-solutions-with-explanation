// const a=[1,2,3,[4,[5,6]],7,8];
// function flatternArray(a){}

// const result=flatternArray(a);
// console.log(result); // [1,2,3,4,5,6,7,8]

const a = [1, 2, 3, [4, [5, 6]], 7, 8];
function flatternArray(a) {
  let result = [];
  for (let i = 0; i < a.length; i++) {
    if (Array.isArray(a[i])) {
      result = result.concat(flatternArray(a[i]));
    } else {
      result.push(a[i]);
    }
  }
  return result;
}
const result = flatternArray(a);
console.log(result); // [1,2,3,4,5,6,7,8]
