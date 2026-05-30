let P = 10000;
let R = 15;
let T = 4;

let CI = P * Math.pow((1 + R / 100), T) - P;

console.log("Compound Interest = " + CI);