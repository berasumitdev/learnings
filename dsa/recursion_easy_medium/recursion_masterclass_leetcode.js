// The Fibonacci numbers, commonly denoted F(n) form a sequence, called the Fibonacci sequence, such that each number is the sum of the two preceding ones, starting from 0 and 1. That is,

// F(0) = 0, F(1) = 1
// F(n) = F(n - 1) + F(n - 2), for n > 1.
// Given n, calculate F(n).

// Example 1:

// Input: n = 2
// Output: 1
// Explanation: F(2) = F(1) + F(0) = 1 + 0 = 1.
// Example 2:

// Input: n = 3
// Output: 2
// Explanation: F(3) = F(2) + F(1) = 1 + 1 = 2.
// Example 3:

// Input: n = 4
// Output: 3
// Explanation: F(4) = F(3) + F(2) = 2 + 1 = 3.

// lecture approach
// use recursion but i think it is inefficient
// as O(2ⁿ) is much worse than O(n)
// since 2ⁿ grows much faster than n, it becomes very slow for large n

function fib(n) {
  // base  case

  // important if n=0 return 0 <= fib(0)
  // if n=1 return 1 <= fib(1)
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}

// let nth_elem = fib(9);
// console.log("The element:", nth_elem);


// iterative approach
// T.C = O(n)
function fib2(n){
  let a=0;
  let b=1;

  for(let i=2;i<=n;i++){
    console.log("loop inside")
    let next=a+b;
    a=b;
    b=next;
  }

  return n===0?0:b;
}

console.log(fib2(5))