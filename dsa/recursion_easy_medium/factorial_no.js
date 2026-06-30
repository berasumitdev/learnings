// n!=n*(n-1)*(n-2)*....*1

function factorialNo(n){
  if(n<0) return null; // edge case
  // base case
   if (n===1 || n===0) return 1;
   return n*factorialNo(n-1);
}

console.log("factorial:",factorialNo(5))