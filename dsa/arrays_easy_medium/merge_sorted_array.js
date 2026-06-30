"use strict";
// You are given two integer arrays nums1 and nums2, sorted in non-decreasing order, and two integers m and n, representing the number of elements in nums1 and nums2 respectively.

// Merge nums1 and nums2 into a single array sorted in non-decreasing order.

// The final sorted array should not be returned by the function, but instead be stored inside the array nums1. To accommodate this, nums1 has a length of m + n, where the first m elements denote the elements that should be merged, and the last n elements are set to 0 and should be ignored. nums2 has a length of n.

// Input: ((nums1 = [1, 2, 3, 0, 0, 0]), (m = 3), (nums2 = [2, 5, 6]), (n = 3));
// Output: [1, 2, 2, 3, 5, 6];

// Input: ((nums1 = [1]), (m = 1), (nums2 = []), (n = 0));
// Output: [1];

let nums1 = [1, 2, 3];
let m = 3;
let nums2 = [2, 5, 6];
let n = 3;

// brute force -- using 3rd array copy & sort

//  time O(m+n) + O((m+n)log(m+n)) + O(m+n) --> O((m+n)log(m+n)) | space O(m+n)
function merge(num1, m, num2, n) {
  let arr3 = [];
  // copy nums 1 element to 3rd array
  for (let i = 0; i < m; i++) {
    arr3.push(num1[i]);
  }
  // copy nums 2 element to 3rd array
  for (let j = 0; j < n; j++) {
    arr3.push(num2[j]);
  }

  // now sort the 3rd array
  arr3.sort((a, b) => a - b);

  // console.log(arr3)
  for (let k = 0; k < m + n; k++) {
    num1[k] = arr3[k];
  }

  return num1;
}

// console.log(merge(nums1, m, nums2, n));

// better approach -- slightly brute force but not sort
// - 2 pointer i & j check small val
// - respective pointer increment
// - remaining put as it is

// here space complexity O(m+n) time complexity 0(m+n)

function merge2(nums1, m, nums2, n) {
  let arr3 = [];
  let i = 0;
  let j = 0;

  while (i < m && j < n) {
    if (nums1[i] <= nums2[j]) {
      arr3.push(nums1[i]);
      i++;
    } else {
      arr3.push(nums2[j]);
      j++;
    }
  }

  // remaining element
  while (i < m) {
    arr3.push(nums1[i]);
    i++;
  }
  while (j < n) {
    arr3.push(nums2[j]);
    j++;
  }

  // copy to nums1
  for (let k = 0; k < m + n; k++) {
    nums1[k] = arr3[k];
  }

  return nums1;
}

// console.log(merge2(nums1, m, nums2, n));
// optimal approach -- without any other array
// - reverse pointer
// tc- O(m+n) sc-O(1)
function merge3(nums1, m, nums2, n) {
  let p1 = m - 1;
  let p2 = n - 1;
  let i=m+n-1
  for (i; i >= 0; i--) {
    // if p2 exceed then break
    if(p2<0) break;

    // step 1 -- easy compare and pointer move
    // check upto p1 not exceed
    if (p1>=0 && nums1[p1] > nums2[p2]) {
      nums1[i] = nums1[p1];
      p1--;
    } else {
      nums1[i]=nums2[p2] // if p2 val smaller
      p2--;
    }
  }

  return nums1;
}
console.log(merge3(nums1, m, nums2, n));


