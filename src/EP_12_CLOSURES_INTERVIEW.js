// data hiding and encapsulation in js via closure

var counter = 0;

function incrementCounter() {
  counter++;
}

// major problem in code is anybody can use conter and modify it

// data hiding

function Counter2() {
  var counter = 0; // now this variable is hidden no one can access from outside

  return function incrementCounter2() {
    counter++;
    console.log(counter); // this forms a closure
  };
}

var callCounter = Counter2();
callCounter(); // now the counter variable is private // thats how we achive data hiding through closures
callCounter();

var callCounter2 = Counter2(); // it is all together new copy // but how this happen i am not clear
callCounter2();

// but this above code is not good way to do

// better practice -- constructor function

function Counter3() {
  var count = 0;

  this.incrementCounter = function () {
    count++;
    console.log("in:",count);
  };

  this.decrementCounter=function(){
    count--;
    console.log("de:",count);
  }
}

var getConstCounter3fn=new Counter3();
getConstCounter3fn.incrementCounter();
getConstCounter3fn.incrementCounter();
getConstCounter3fn.incrementCounter();
getConstCounter3fn.decrementCounter();


// disadvantages of closures

// over consumption of memory , not garbage collected not handle properly memery leak happen

// gurbage collector : unused variable free 
// how closures and gurbage collector relatable

function a(){
  var x=0,z=10; // z is not used though it is part of closure  so z gurbage collected smartly by latest browser v8 gurbage collected
   return function b(){
    console.log(x);
  }
}

var y=a();

y();