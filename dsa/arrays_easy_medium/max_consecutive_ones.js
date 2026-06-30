"use strict";
// Given a binary array nums, return the maximum number of consecutive 1's in the array.

 

// Example 1:

// Input: nums = [1,1,0,1,1,1]
// Output: 3
// Explanation: The first two digits or the last three digits are consecutive 1s. The maximum number of consecutive 1s is 3.
// Example 2:

// Input: nums = [1,0,1,1,0,1]
// Output: 2

//  approach
// current count & max count
// if num = 0 then reset current count
function maxConsecutiveBinaryOne(arr){

  let currentCount=0;
  let maxCount=0;

  let i=0;

  while(i<arr.length){
    if(arr[i]===1){
      currentCount++;
      // maxCount=currentCount; // don't put directly current value to max , compare it 
        maxCount = Math.max(maxCount, currentCount);
    }else{
      currentCount=0; // reset the current count
    }
    i++;
  }

  return maxCount;
}

let nums = [0,1,1,1,0,0,1,1,1,1,0];

// on edge case is [1,1,1,0,1]
console.log(maxConsecutiveBinaryOne(nums));