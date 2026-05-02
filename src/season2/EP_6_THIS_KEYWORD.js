"use strict"
// 1. this in global space

/*

-- this keyword in global space always represents(gobal object) Window Object (for browser)
-- understand one thing js run on js runtime environment for browser it is diff for node js global obj is diff
-- for browser global obj is - Window
-- for nodejs - global 
*/ 
console.log(this)

// this inside a function

// 2. function scope
function x(){
  console.log(this);
  // in strict mode it is undefined!
  // in non strict mode it is global obj 
  // why does this happen?
}
x(); 

// 3. this in strict mode - (this substitution)
// [---------------VERY VERY IMP NOTE------------------------]
// there is a phenomena (this submission)
// if the value of this keyword anytime undefined or null 
// js will replase this keyword will be replased with globalObject in non-strict mode
// if in interview ask what is the value of this keyword in fn scope, tell undeifned but due to this substitution it show global obj in non strict mode


// 4. this value depends on how the (fn is called ) this is called (window)

x(); // this value -> undefined!!

// but if we call like this
window.x(); // give window object

// 5. this inside a object's method

// do you know what isthe diff between fn and method??
// if fn is a part of object then it is called as method of the obj 
const obj={
  a:10,
  y:function(){
    // y is a method
    console.log(this) 
    console.log(this.a)// 10
  }
}


obj.y(); // if we call lik ethis it give object only---->>{"a": 10} 

// 6. call apply bind methods (sharing methods)

// when there, is a method present in one obj we can share the method to other obj via this methods 

// example 
const student={
  name:"Sumit",
  printName:function(){
    console.log(this);
    console.log(this.name);

  }
}

const student2={
  name:"Anwesha"
}

student.printName();

// can we call student2.printName() ! no give error because we not define any method in student2 obj, we can share method of student to studen2 by overriding this value

// student.printName.call(// take value of this keyword)
student.printName.call(student2); // here we try to override this keyword with diff obj  // op-> Anwesha

// later learn call / apply / bind

// 7. this inside arrow function
// [VVI]
//[ARROW FUNCTIONS DON'T PROVIDE THEIR ARROW BINDINGS -- it retains the this value of the enclosing lexical context]

// in arrow fn `doesnot have its own this this represnt its enclosing lexical context

const obj_ths={
  a:30,
  z:()=>{console.log("ARROW",this)
    console.log("ARROW val",this.a)
  }

}
obj_ths.z();// ARROW Window {window: Window, self: Window, document: document, name: '', location: Location// it not give obj output give its lexical scope global
// ARROW val undefined // because in global scope no a present

// 8. this inside nested arrow function
// --------------------------VERY VERY IMPORTANT-------------------------
const obj_ths2={
  a:30,
  out_fn:function(){

    console.log("out fn this reprensts",this)

    // why arrow fn behave like this , here for arrow fn encloded  lexical env inside out_fn in out_fn this represnts: obj_only
    const in_fn=()=>{
      console.log("nested",this) // just find enclosing lexical context of arrow fn
    }
    in_fn();
  }

}
obj_ths2.out_fn() // nested {a: 30, out_fn: ƒ}

// out fn this reprensts {a: 30, out_fn: ƒ}
// EP_6_THIS_KEYWORD.js:106 nested {a: 30, out_fn: ƒ}

// 9. this inside DOM
/* 
what is this represents inside DOM!
--> reference to HTMLelement

<button onclick="alert(this)">Click me to check this</button>
op:
[object HTMLButtonElement] 


*/

// laler figure it how it behave inside class/constructor