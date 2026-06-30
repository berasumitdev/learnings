"use strict";
// find sum of all elements in array

let arr = [3]
let n=arr.length-1;

function findArrSum(n){
  if(n<0) return 0;
 
  return arr[n]+findArrSum(n-1);

}

let sum=findArrSum(n);
// console.log(sum);





//  find sum of odd no in array using recursion
let b = [1,3,4,5,6,2,1];
let index = b.length - 1;

function sumOddNoArray(index){
if(index < 0) return 0;

if(b[index]%2!==0){
  return b[index]+sumOddNoArray(index-1);
}else{
   return sumOddNoArray(index-1)
}
}
let oddSum=sumOddNoArray(index);
console.log(oddSum)