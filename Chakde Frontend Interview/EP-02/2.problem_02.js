var obj = {
  helloWord: function () {
    return "hellow, world " + this.name;
  },
  name: "hello",
};

var obj2 = {
  helloWorld: obj.helloWord,
  name: " bye",
};

console.log(obj2.helloWorld()); // hellow, world bye
console.log(obj2.helloWorld.call(obj)); // hellow, world hello
