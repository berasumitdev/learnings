// real life use of map,filter,reduce

// map , filter , reduce is the higher order functions in javascript

const arr1 = [5, 2, 3, 7, 2];

// map fn is used to transform array and give new array

// transform mean each of the element changes

// double -> [10.4.6,14,4];
// triple -> [15,6,9,21,6];
// binary -> ["101","10"....]

// const op=arr1.map(--transformation logic function--)

function double(x) {
  return x * 2;
}

function triple(y) {
  return y * 3;
}

function binary(z) {
  return z.toString(2);
}

const op1 = arr1.map(double);
const op2 = arr1.map(triple);
const op3 = arr1.map(binary);

console.log("double", op1);
console.log("triple", op2);
console.log("binary", op3);

// also we can use arrow function =>
// arr.map((x)=>x*2); // valid syntax

// filter fn is used to filter element from array

// arr.filter(__filter logic__)

const arr2 = [5, 2, 3, 7, 2, 4, 0];
// filter odd no or filter based on logic

function isOdd(x) {
  return x % 2;
}

const op4 = arr2.filter(isOdd);
console.log("odd filter", op4);

console.log(arr2.filter((x) => x > 5)); // op-> [7];

// REDUCE function
// but it actually not reduce anything
// it basically use where we have taken all elements of array and and get singe digit value

const arr3 = [5, 2, 3, 7, 2, 4, 0];

// use case maybe we want sum of element or find max

// normal way to find sum!

function findSum(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }

  return sum;
}
console.log("normal way find sum", findSum(arr3));

// how we use reduce

/*
 const op5=arr3.reduce(


--- take 2 parameter ----

function(accumulator,cuurent){

  },__initial accumulator__
 )

 */

const op5 = arr3.reduce(function (acc, curr) {
  acc = acc + curr;
  return acc;
}, 0);

console.log("reduce way", op5);

// find max

const op6 = arr3.reduce((acc, curr) => {
  if (curr > acc) {
    acc = curr;
  }

  return acc;
}, 0); // assume non empty pos array so 0 min

console.log("max", op6);

// now some real world use case

const users = [
  {
    f_name: "sumit",
    l_name: "bera",
    age: 25,
  },
  {
    f_name: "amit",
    l_name: "sharma",
    age: 30,
  },
  {
    f_name: "priya",
    l_name: "singh",
    age: 22,
  },
  {
    f_name: "rohit",
    l_name: "das",
    age: 28,
  },
  {
    f_name: "sneha",
    l_name: "paul",
    age: 24,
  },
];


// we have to array of fullname
 const op7=users.map(x=>x.f_name+" "+x.l_name);

 console.log(op7)

 // next is we haveto count how many person present with same age
//  {
//   28:1,
//   22:1...
//  } // we will use reduce as we want single object

// acc __initial_val__={}
// curr= {
  //   f_name: "sumit",
  //   l_name: "bera",
  //   age: 25,
  // }
const op8=users.reduce(function(acc,curr){

  if(acc[curr.age]){
  acc[curr.age]=++acc[curr.age]
  }else{
    acc[curr.age]=1;
  }

  return acc;

},{})

console.log(op8)

// last is filter user whose age is > 27 // find first name

const op9=users.filter((x)=>x.age>27).map((y)=>y.f_name);
console.log(op9)

// we can also use reduce forthis above solution