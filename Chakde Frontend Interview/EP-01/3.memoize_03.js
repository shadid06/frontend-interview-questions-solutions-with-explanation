// add function is called to get new value

// memoizeAdd(1, 2) // 3

// add function is noy executed: previous result is returned

// memoizeAdd(2,3); //5

// Add function is called to get new value

// memoizeAdd(1, 2); // 3

// add function is not executed: previous result is returned

// memoizeAdd(2, 3); // 5

// add function is not executed: previous result is returned

const map = new Map();

function memoizeHere(fn) {
  return function (...args) {
    const key = args.toString();
    if (map.has(key)) {
      console.log("returning from cache");
      return map.get(key);
    }
    map.set(key, fn(...args));
    return map.get(key);
  };
}

const add = (a, b) => a + b;

const memoizeAdd = memoizeHere(add);

console.log(memoizeAdd(1, 2));
console.log(memoizeAdd(2, 3));
console.log(memoizeAdd(1, 2));
console.log(memoizeAdd(2, 3));
console.log(memoizeAdd(1, 2));
