"use strict";
// Given an integer n, return true if it is a power of two. Otherwise, return false.

// An integer n is a power of two, if there exists an integer x such that n == 2x.

 

// Example 1:

// Input: n = 1
// Output: true
// Explanation: 2^0 = 1

// Example 2:
// Input: n = 16
// Output: true
// Explanation: 2^4 = 16

// Example 3:
// Input: n = 3
// Output: false


 // my solution but T.C is O(n)
let n=1;
let i=0;

function isPowerOfTwo(i){

  if(Math.pow(2,i)>n) return  false;
  if(Math.pow(2,i)===n) return  true;
  return isPowerOfTwo(i+1);
}

// console.log(isPowerOfTwo(i));


// better solution 

function checkPowerOfTwo(n){

  // base case
  if(n===1) return true; 
  if(n<1 || (n%2!==0)) return false
  else return checkPowerOfTwo(n/2);

}

let x=16

console.log("Approach 2:",checkPowerOfTwo(x))