const input = document.createElement("input");

const state = { value: "Hi" };

model(state, input);

function model(state, element) {
  Object.defineProperty(element, "value", {
    get: function () {
      return state.value;
    },
    set: function (value) {
      state.value = value;
    },
  });
  element.addEventListener("change", function () {
    state.value = this.value;
  });
}

console.log(input.value); // Hi

state.value = "Bye";

console.log(input.value); // Bye

input.value = "Hello";

input.dispatchEvent(new Event("change"));

console.log(state.value); // Hello
