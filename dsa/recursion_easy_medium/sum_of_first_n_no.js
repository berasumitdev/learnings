"use strict"
//  find sum of first n no using recursion
// 1,2,3,4,5 = 15

//  approach should be 5,4,3,2,1 - like 5 will start  what is total after 4 .. like that recursion

function sumRecursion(n){
//  base case 
if(n===0) return 0;

return n+sumRecursion(n-1);
}

console.log(sumRecursion(100));