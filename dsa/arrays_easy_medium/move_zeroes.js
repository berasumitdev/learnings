"use strict";
// Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements.

// Note that you must do this in-place without making a copy of the array.

// Example 1:

// Input: nums = [0,1,0,3,12]
// Output: [1,3,12,0,0]
// Example 2:

// Input: nums = [0]
// Output: [0]

// tc-O(n) sc-O(1)
function move_zeros(arr) {
  let k = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      arr[k] = arr[i];
      k++;
    }
  }

  // fill remaining pos with 0
  for (let i = k; i < arr.length; i++) {
    arr[i] = 0;
  }

  console.log(arr);
}
let arr = [0, 0, 1, 0, 12];
move_zeros(arr);

// another approach swap method
function move_zeros_swap(arr) {

  let k=0;
  for(let i=0;i<arr.length;i++){
    if(arr[i]!==0){
       let temp=arr[i];
       arr[i]=arr[k];
       arr[k]=temp;

       k++;
    }
  }
}


move_zeros_swap(arr);