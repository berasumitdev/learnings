// check no is power of 2 
// better solution use  bitwise and operator where T.C - O(1)

/*
---------------------------------------------------------
Important concept is that 
 - power of 2 in binary has exactly one 1 bit

 if we (n & (n-1)) it always give 0
---------------------------------------------------------
*/

let n=0

function isCheckPowerOfTwo(){
  if(n>0 && (n&(n-1))===0) return true;
  else return false;
}

let result=isCheckPowerOfTwo();
console.log(`${n} is power of 2? ${result}`);

