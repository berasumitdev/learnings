"use strict";
// Input: ((nums = [3, 2, 2, 3]), (val = 3));
// Output: (2, (nums = [2, 2, _, _]));

// Input: ((nums = [0, 1, 2, 2, 3, 0, 4, 2]), (val = 2));
// Output: (5, (nums = [0, 1, 4, 0, 3, _, _, _]));


function removeElement(arr,val){

  console.log(arr)

  let k=0;
  if(arr.length===0) return k;

  for(let i=0;i<arr.length;i++){
   if(arr[i]!==val){
      arr[k]=arr[i];
      k++;
    }
  }

  console.log(arr)

  return k;

}

let arr = [0, 1, 2, 2, 3, 0, 4, 2];
let val=2;

console.log("no of element not equal to val:",removeElement(arr,val))