"use strict";


// linear search algorithm T.C - O(n)
function linearSearch(arr,target){
  for(let i=0;i<arr.length;i++){
    if(arr[i]===target) return i;
  }
  return -1;
}

let arr=[3,-20,4,99,54,3,7];
let target=99;

console.log("item found in index:",linearSearch(arr,target) )