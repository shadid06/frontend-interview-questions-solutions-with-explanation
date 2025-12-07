//input

const obj = [
  {
    key: "sample_key_1",
    value: "sample value 1",
  },
  {
    key: "sample_key_2",
    value: "sample value 2",
  },
  {
    key: "sample_key_3",
    value: "sample value 3",
  },
  {
    key: "sample_key_1",
    value: "sample value 1",
  },
  {
    key: "sample_key_4",
    value: "sample value 4",
  },
  {
    key: "sample_key_1",
    value: "sample value 1",
  },
];

//code

const output = {};
obj.forEach((item) => {
  if (output[item.key]) {
    output[item.key].push(item);
  } else {
    output[item.key] = [item];
  }
});
console.log("output", output);

const output2 = obj.reduce((acc, item) => {
  acc[item.key] = acc[item.key] || [];
  acc[item.key].push(item);
  return acc;
}, {});
console.log("output2", output2);

//output

const sample_output = {
  sample_key_1: [
    { key: "sample_key_1", value: "sample value 1" },
    { key: "sample_key_1", value: "sample value 1" },
    { key: "sample_key_1", value: "sample value 1" },
  ],
  sample_key_2: [{ key: "sample_key_2", value: "sample value 2" }],
  sample_key_3: [{ key: "sample_key_3", value: "sample value 3" }],
  sample_key_4: [{ key: "sample_key_4", value: "sample value 4" }],
};
