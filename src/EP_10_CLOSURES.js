// CLOSURES IN JAVASCRIPT

function x() {
  var a = 7; // 'a' is in lexical scope of y()

  function y() {
    console.log(a);
    // y() forms a closure with variable 'a'
    // it can access 'a' because of lexical scope
  }

  y(); // calling y inside x
}

x(); // output: 7

// REAL CLOSURE EXAMPLE (IMPORTANT)

function a() {
  var sumit = 25;
  // local variable of function 'a'

  function b() {
    console.log(sumit);
    // b() remembers 'sumit' even after 'a' is finished
  }

  return b;
  // returning function WITH its lexical scope (closure)
}

var getVal = a();
// a() executes and is removed from call stack
// BUT 'b' still has access to 'sumit' via closure

console.log(getVal);
// prints function definition (b), not execution

// imagine many lines of code here...

getVal();
// output: 25
// even though 'a()' is gone, 'b()' remembers 'sumit'

// KEY CONCEPTS (IMPORTANT FOR INTERVIEW)

// 1. Closure = function + its lexical environment
// 2. Functions remember variables from where they are created
// 3. Variables are NOT destroyed if referenced by a closure
// 4. JS does NOT copy variable → it keeps reference
// 5. Closures help in data hiding, encapsulation, callbacks

// KNOLEDGE TEST

function o_f() {
  var a = 25;

  function i_f() {
    console.log(a);
  }

  // update a before return
  a=200;
  return i_f;
}

var getVal2 = o_f();
console.log(getVal2)
getVal2(); // it try to get ref to a  // o/p 200

// closures even works multiple inner functions

// use of closures
// - module design
// - currying
// - functions like once
// - memoize
// - maintaining state in async world
// - setTimeout
// - Iterators