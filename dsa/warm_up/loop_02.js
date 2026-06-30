"use strict";
// p1 -- waf search a element return index

let arr=[1,4,5,7,8,9,0]

function searchElement(arr,elem){
for(let i=0;i<arr.length;i++){
    if (arr[i]===elem) return i;
}

return -1; // if not found
}

let index=searchElement(arr,30)
console.log(index===-1?"NOT FOUND":index)

// p2 -- waf that returns the number of neg numbers in an array


let arr2=[1,4,5,7,8,9,0,-9]

function checkNeg(arr){
    // count 
    let count =0;

    // loop
    for(let i=0;i<arr.length;i++){
        if(arr[i]<0){
            count++;
        }
    }

    return count;
}

console.log("NEG NO:",checkNeg(arr2));
// p3 -- waf that returns the largest no in an array
let arr3=[-1,-4,-5,-7,-8,-90,0,18,2]

function findLargest(arr){
    let l=arr[0];

    for(let i=0;i<arr.length;i++){
        if(arr[i]>l){
            l=arr[i];
        }
    }

    return l;
}

console.log("LARGEST:",findLargest(arr3))

// p4 -- waf that returns the smallest no in an array
let arr4=[-1,-4,-5,-7,-8,-90,0,18,2]

function findSmallest(arr){
    let s=arr[0];

    for(let i=0;i<arr.length;i++){
        if(arr[i]<s){
            s=arr[i];
        }
    }

    return s;
}

console.log("SMALLEST:",findSmallest(arr3))