// Write a function that reverses a string. The input string is given as an array of characters s.
// You must do this by modifying the input array in-place with O(1) extra memory.

// Example 1:
// Input: s = ["h","e","l","l","o"]
// Output: ["o","l","l","e","h"]

// Example 2:
// Input: s = ["H","a","n","n","a","h"]
// Output: ["h","a","n","n","a","H"]


function reverseString(arr){
  // space complexity o(1) because space not grow based on n
  let i=0
  let j=arr.length-1;

  while(i<j){
    let temp=arr[i];
    arr[i]=arr[j];
    arr[j]=temp;
    i++;
    j--;
  }

  return arr;
}

// let arr = ["h", "e", "l", "l", "o"];
let arr = ["H", "a", "n", "n", "a", "h"];

console.log("original: ", arr)
console.log("reverse: ",reverseString(arr))