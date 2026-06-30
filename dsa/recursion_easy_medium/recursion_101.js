function hello(num){

  //  base case 
  if(num === 0) return ;
  console.log("namste ...", num);
  num--;
  hello(num);
}
let num=5
// hello(5);

// problem - print n t0 1 using recursion

function printNumDec(n){

  // base case
  if(n<1) return;

  console.log(n);
  --n;
  // recursive case
  printNumDec(n);

}


// printNumDec(10);

// problem - print 1 t0 n using recursion

let i=1
function printNumInc(n){
  // base case
  if(i>n) return;

  console.log(i);
  ++i;
  // recursive case
  printNumInc(n);

}

printNumInc(11);

// RECURSION T.C - O(n) S.C - O(n)