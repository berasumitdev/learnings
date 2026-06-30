"use strict";
// Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.

// You must implement a solution with a linear runtime complexity and use only constant extra space.

// Example 1:

// Input: nums = [2,2,1]

// Output: 1

// Example 2:

// Input: nums = [4,1,2,1,2]

// Output: 4

// Example 3:

// Input: nums = [1]

// Output: 1

// My approach
// T.C - O(n log n)

function singleNo(arr) {
  arr.sort((a, b) => a - b);

  for (let i = 0; i < arr.length; i = i + 2) {
    if (arr[i] !== arr[i + 1]) {
      return arr[i];
    }
  }
}

let nums = [2, 2, 1,1,4];

// console.log("Single No:", singleNo(nums));

// another approach is use bitwise xor operator
// T.C - O(n)

function singleNo2(arr) {
  let xor = 0;
  for (let i = 0; i < arr.length; i++) {
    xor=xor^arr[i];
  }
  return xor;
}
console.log("Single No:", singleNo2(nums));
