"use strict";

console.log("LOOP 1")
for (let i = 0; i < 5; i++) {
    console.log(i)
}

console.log("LOOP 2")
for (let i = 0; i < 5; ++i) {
    console.log(i)
}


console.log("LOOP 3")
for (let i = 3; i < 5; i++) {
    console.log(i)
}

console.log("LOOP 4")
for (let i = 4; i < 1; i++) {
    console.log(i)
}

// if we dont use strict mode 
// automatically creates global variables in non-strict mode
// window.i = 0;   // in browser

let arr = [4, 5, 6, 9, 9, 8, 45, 72, 0, 5];
for (let i = 0; i < arr.length; i++) {
    console.log(arr[i])
}

// print odd no in array
console.log("odd no in array")
for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
        console.log(arr[i]);
    }
}

// while loop
let i=2;
while(i<=4){
    console.log("while loop",i)
    i++;
}