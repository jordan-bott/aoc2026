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

const highestID = [{ 0: 0 }, { 0: 0 }, { 0: 0 }];

for (const [k, v] of Object.entries(idCount)) {
  if (v >= Object.values(highestID[0])[0]) {
    highestID[2] = highestID[1];
    highestID[1] = highestID[0];
    highestID[0] = { [k]: v };
  } else if (v >= Object.values(highestID[1])[0]) {
    highestID[2] = highestID[1];
    highestID[1] = { [k]: v };
  } else if (v >= Object.values(highestID[2])[0]) {
    highestID[2] = { [k]: v };
  }
}

console.log(highestID);

const multipliedID =
  Object.keys(highestID[0])[0] *
  Object.keys(highestID[1])[0] *
  Object.keys(highestID[2])[0];

console.log(multipliedID);
