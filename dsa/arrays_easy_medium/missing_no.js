"use strict";
// Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array.

// Example 1:

// Input: nums = [3,0,1]

// Output: 2

// Explanation:

// n = 3 since there are 3 numbers, so all numbers are in the range [0,3]. 2 is the missing number in the range since it does not appear in nums.

// Example 2:

// Input: nums = [0,1]

// Output: 2

// Explanation:

// n = 2 since there are 2 numbers, so all numbers are in the range [0,2]. 2 is the missing number in the range since it does not appear in nums.

// Example 3:

// Input: nums = [9,6,4,2,3,5,7,0,1]

// Output: 8

// Explanation:

// n = 9 since there are 9 numbers, so all numbers are in the range [0,9]. 8 is the missing number in the range since it does not appear in nums.


// my approach 
  // - sort Array
  // - check index mach with No
  // - if not mach break loop return a[i]
 
// T.C - O(nlogn) S.C -O (1) 

function missingNo(arr){
  arr.sort((a,b)=>a-b);
  for(let i=0;i<=arr.length;i++){
    if(arr[i]!==i){
      return i;
    }
  }
}

  let nums = [0,1,2,4];

  // console.log(missingNo(nums))


  // better approach
  // sum of n no
  // calculate the actual sum
  // missing no = total - actual
  // T.C - O(n)

  function missingNo2(arr){
    let n=arr.length;
    let totalSum=(n*(n+1))/2;
    let actualSum=0
    for(let i=0;i<arr.length;i++){
      actualSum+=arr[i];
    }
    return totalSum-actualSum
  }

  console.log(missingNo2(nums))

  // best approach is use bitwise operator