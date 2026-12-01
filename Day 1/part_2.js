import input from "./input.js";

// const input = `2
// 1
// 3
// 4
// 2
// 2
// 3
// 4`;

// console.log(input)

const inputStr = JSON.stringify(input);
const strippedInput = inputStr.replaceAll('"', "");
const ids = strippedInput.split("\\n");

// console.log(ids);

const idCount = {};

for (let i = 0; i < ids.length; i++) {
  if (ids[i] in idCount) {
    idCount[ids[i]] += 1;
  } else {
    idCount[ids[i]] = 1;
  }
}

const largestInt = Number.MAX_SAFE_INTEGER;

const lowestID = [
  { [largestInt]: largestInt },
  { [largestInt]: largestInt },
  { [largestInt]: largestInt },
];

for (const [k, v] of Object.entries(idCount)) {
  if (v <= Object.values(lowestID[0])[0]) {
    lowestID[2] = lowestID[1];
    lowestID[1] = lowestID[0];
    lowestID[0] = { [k]: v };
  } else if (v <= Object.values(lowestID[1])[0]) {
    lowestID[2] = lowestID[1];
    lowestID[1] = { [k]: v };
  } else if (v <= Object.values(lowestID[2])[0]) {
    lowestID[2] = { [k]: v };
  }
}

console.log(lowestID);

const multipliedID =
  Object.keys(lowestID[0])[0] *
  Object.keys(lowestID[1])[0] *
  Object.keys(lowestID[2])[0];

console.log(multipliedID);
