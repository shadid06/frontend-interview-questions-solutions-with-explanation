function debounce(func, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

function handleInput(data) {
  console.log(`Input: ${data}`);
}

const debouncedHandleInput = debounce(handleInput, 500);

console.log(debouncedHandleInput("s"));
console.log(debouncedHandleInput("sh"));
console.log(debouncedHandleInput("sha"));
console.log(debouncedHandleInput("sham"));
console.log(debouncedHandleInput("shami"));
console.log(debouncedHandleInput("shamim"));
