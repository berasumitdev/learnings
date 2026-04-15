console.log("hiiii..")

// hoisting
console.log(x); // undefined
console.log(square); // whole function obj
// console.log(y) // ReferenceError: y is not defined

var x=7;
function square(n){
  var ans=x*x;
  return ans;
}

console.log(x);
console.log(square)


// hoisting in expect normal js function

console.log("ARROW FN",getName) //ARROW FN undefined 

var getName=()=>{
  console.log("hi, i am sumit")
}