// functional programming is huge

// a function which takes another function as argument or returns function that fn. is higher order function

function x() {
  console.log("namaste");
}

function y(x) {
  x();
}

const radius = [3, 1, 2, 4]; // how we calculate area of circle for 4 radius circle

// most of us write

const calArea = function (radius) {
  const output = [];

  for (let i = 0; i < radius.length; i++) {
    output.push(Math.PI * radius[i] * radius[i]);
  }

  return output;
};

// console.log(calArea(radius));

// if we have to calculate circumference! we do same thing!!

const calCircumference = function (radius) {
  const output = [];

  for (let i = 0; i < radius.length; i++) {
    output.push(2 * Math.PI * radius[i]);
  }

  return output;
};

// console.log(calCircumference(radius));

// and diameter!
const calDimeter = function (radius) {
  const output = [];

  for (let i = 0; i < radius.length; i++) {
    output.push(2 * radius[i]);
  }

  return output;
};

// console.log(calDimeter(radius));

// but interview that is the not good practice!!

// best practice - modular way /reusuability / functional way / previosley we do lot of repetative work !!

// now see good way

const area = function (radius) {
  return Math.PI * radius * radius;
};
const circumference = function (radius) {
  return 2 * Math.PI * radius;
};
const diameter = function (radius) {
  return 2 * radius;
};

const calculate=function(radius,logic){
   const output = [];

  for (let i = 0; i < radius.length; i++) {
  output.push(logic(radius[i]));
  }

  return output;
}

console.log(calculate(radius,area)) // calculate -> higher order function area-> call back function
console.log(calculate(radius, circumference));
console.log(calculate(radius, diameter));

// we have abstructed logic and its responsibility only do the logic

// it similar like map -> its also higher order function

console.log(radius.map(area)) // its given by js

// // later little bit hw on how it works !!
// Array.prototype.calculate=function(){

// }

// radius.calculate(area) // its similar like map
// wantch video prototype inheritence

// thats how we write polyfils