"use strict";
// Write a function to print the first n numbers of the Fibonacci series.
// ans last element ... 34

function printFibSeries(n) {
  let a = 0;
  let b = 1;

  if (n <= 0) {
    console.log("please give a valid no");
    return;
  }

  for (let i = 0; i < n; i++) {
    console.log(a);

    let next_element = a + b;
    a = b;
    b = next_element;
  }
}

// printFibSeries(3);

// find nth no of a fibonacci series

//  0, 1, 1, 2, 3, 5, 8
// f(5) => 3
// iteration approach
function getNthElementInFibSeries(n) {
  let f_elem = 0;
  let s_elem = 1;

  for (let i = 0; i < n-1; i++) {

    
    let next_elem = f_elem + s_elem;


    f_elem = s_elem;

    s_elem = next_elem;

  }

  return f_elem;
}

let n_th_elem = getNthElementInFibSeries(4);
console.log(n_th_elem);
// recursion approach
