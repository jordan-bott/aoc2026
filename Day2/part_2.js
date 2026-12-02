import input from "./input.js";

// const input = "vbgyor";

let i = input;

const instDict = {
  ro: 1,
  ry: 2,
  rg: 3,
  rb: 4,
  rv: 5,
  rr: 6,
  oy: 1,
  og: 2,
  ob: 3,
  ov: 4,
  or: 5,
  oo: 6,
  yg: 1,
  yb: 2,
  yv: 3,
  yr: 4,
  yo: 5,
  yy: 6,
  gb: 1,
  gv: 2,
  gr: 3,
  go: 4,
  gy: 5,
  gg: 6,
  bv: 1,
  br: 2,
  bo: 3,
  by: 4,
  bg: 5,
  bb: 6,
  vr: 1,
  vo: 2,
  vy: 3,
  vg: 4,
  vb: 5,
  vv: 6,
};

console.log(i);

let sortedInput = "";

for (const c of i) {
  if (c === "b") {
    sortedInput = "b" + sortedInput;
  } else if (c === "g") {
    sortedInput += "g";
  }
}

i = i.replaceAll("b", "");
i = i.replaceAll("g", "");

console.log("no bg:", i);

for (const k of i) {
  if (k === "v") {
    sortedInput = "v" + sortedInput;
  } else if (k === "y") {
    sortedInput += "y";
  }
}

i = i.replaceAll("v", "");
i = i.replaceAll("y", "");

console.log("input before R:", i);

for (const j of i) {
  if (j === "r") {
    sortedInput = "r" + sortedInput;
  } else if (j === "o") {
    sortedInput += "o";
  }
}
console.log("sorted:", sortedInput);

let lastChar = "r";
let total = 0;

for (const char of sortedInput) {
  total += instDict[`${lastChar}${char}`];
  lastChar = char;
}

console.log(total);
