// deep dive into functions

// first class functions anonymous functions

// what us anonymous function
// what is diff btw fn statement/ fn expression/ fu declaration


// major diff between fn statement/fn expression is **hositing**

a(); // give fn output "hi a fn call"
b(); // give op undefined // acts like variable 

// 0. function statement

function a() {
  // this is function statement
  console.log("hi a fn call");
}
// 1. function expression

// function acts like a value
var b = function () {
  console.log("b called"); // this is function expression
};



// 2. function declaration
// function declaration aka function statement both are same
function c(){
  console.log("c call")
}

// 3. anonymous function

// its similar to function statement but without identity / name 

// but we cant write like this it give 
// error -> Uncaught SyntaxError: Function statements require a function nameUnderstand this error

// function (){

// }

// so we have to use anonymous function where functions acts like or usage as **value** like that
var x =function(){
  console.log("anonymous fn")
}


// 4. named function expression

var d = function namex() {
  console.log("d called"); // we just give name
};

// a famous interview question is 
// if we call like 
d(); // it give output

// but can we call like 
 namex(); 
// no it will through a error reference error namex is not define because it is not define in global scope 


// 5. difference between parameters & arguments?

function hello(param1,param2){
  // param1 ,param2 local / function scope lable, variable
}

hello(args1,args2)// passing value is argument

// 6. first class functions (very important) // FUNCTIONS ARE FIRST CLASS CITIZEN

// fn is js is very beautiful 

function func1(param1){
  console.log(param1);

  return function i_f(){

  }
}

function func2(){}

func1(func2); // passing another function as a argument to another function

// THE  ABILITY TO USE FUNCTION AS A VALUE LIKE PASS ARGUMENT/ RETURN FROM FUNCTION known AN FIRST CLASS FUNCTION

// 7. arrow functions
