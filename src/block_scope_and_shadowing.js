var a=100;
let b=200;
const c=300
{
  var a = 1;
  let b = 2;
  const c = 3;

  console.log(a); // shadows  global scope //
  console.log(b);
  console.log(c);
}

console.log(a);
console.log(b);
console.log(c);

// illegal shadowing

let sumit=25;
{
  var sumit=26; // Uncaught SyntaxError: Identifier 'sumit' has already been declared
}


const suman=30;
{
  var suman = 31; // Uncaught SyntaxError: Identifier 'sumit' has already been declared
}

// why this is illegal

// var is function/global scoped
// it tries to decalare sumit/suman in the same scope
// but let/const alredy decalred it so it conflictes

//Legal Shadowing (Correct Cases)