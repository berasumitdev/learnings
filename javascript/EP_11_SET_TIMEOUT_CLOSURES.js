// DEEP DIVE INTO CLOSURES WITH SET_TIMEOUT

function func1() {
  var i = 1;

  setTimeout(function () {
    console.log(i); // this function forms a closures with i reference to its lexical scope value// whwere ever the function goes it remeber it // whet settimeout do it take the callback function and store into separate place (event loop/callback queue) and attach a timer to it , when the timer expires then it run the call back function
  }, 3000); // it run later  js not wait

  console.log("deep dive in to closures");
}

// func1();

// let suppose a given problem is print 1 tp 5 with respective time delay

function func2() {
  for (var i = 1; i <= 5; i++) {
    setTimeout(function () {
      console.log("CALL BACK ", i);
    }, i * 1000);

    console.log("FOR LOOP ", i);
  }
}

// func2();

// FOR LOOP  1
// FOR LOOP  2
// FOR LOOP  4
// FOR LOOP  3
// FOR LOOP  5

// CALL BACK  6
// CALL BACK  6
// CALL BACK  6
// CALL BACK  6
// CALL BACK  6

// THIS  UNEXPECTED RESULT BECAUSE var is a global scope and all the 5 copy of setTimeout call back function i reference to same value i which is not updated by the time of for loop complete i value get updated to 6 and all call back fn i refer to same value 6  all of this happen because closures

// HOW WE CAN HANDLE THIS BEHAVIOUR?
function func3() {
  for (let i = 1; i <= 5; i++) {
    setTimeout(function () {
      console.log("CALL BACK ", i);
    }, i * 1000);

    console.log("FOR LOOP ", i);
  }
}
// func3();

// to handle this we have to use let variable because let variable is block scoped so when for loop run it make separate scope varibale // deffernt varible and call back function reference to those value

// THERE IS ANOTHER WAY TO HANDLE THIS WITHOUT LET VARIABLE

function func4() {
  for (var i = 1; i <= 5; i++) {

    function closeFunction(x) {
// this makes a closures with x ref to val 
      setTimeout(function () {
        console.log("CALL BACK ", x);
      }, x * 1000);

    }

    closeFunction(i)

    console.log("FOR LOOP ", i);
  }
}
func4();

// this behavior happen using var variable do to global scope and closures we can give the variable and form a separte clousures

// FOR LOOP  1
// FOR LOOP  2
// FOR LOOP  3
// FOR LOOP  4
// FOR LOOP  5
// CALL BACK  1
// CALL BACK  2
// CALL BACK  3
// CALL BACK  4
// CALL BACK  5