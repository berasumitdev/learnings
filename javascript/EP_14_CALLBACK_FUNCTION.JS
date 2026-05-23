// 1. WHAT IS CALLBACK FUNCTION IN JAVASCRIPT

// in js function can be first class cityzen ,means a function can be pass as a args to another function the function is pass called call back function
// this give way to do async task in js synchronous world

function x(y) {
  console.log("x");
  y();
}

// function y will used later by function x
x(function y() {
  console.log("y");
});

// example
// setTimeout store the cb function in differnet memory space and attach a timer, when timer expires the cb fn execute
setTimeout(function callBackFn() {
  console.log("timer");
}, 4000);
//  JAVASCRIPT IS A SYNCHRONOUS AND SINGLE THREADED LANGUAGE

// BLOCKING THE MAIN THREAD

// we should not block the main thread/ singe call stack for heavy operation we should use call back

// POWER OF CALLBACKES

// DEEP ABOUT EVENT LISTENERS

// we basiclly add a event listner and when the event is happen like "click" then the call back function will call basiclly it come to callstack and execute
document.getElementById("clickMe").addEventListener("click", function cb() {
  console.log("clicked");
});

// CLOSURES DEMO WITH EVENT LISTENERS
// var timer=0;
// document.getElementById("clickMe").addEventListener("click",
//   function cb(){
//     console.log("clicked",timer++)
//   }
// ) // this is not a good code as timer varibale can be modified!!

// so we will use closure for data hiding

function attachEventListners() {
  let count = 0;

  document
    .getElementById("closures_with_event_listner")
    .addEventListener("click", function cb() {
      console.log("counter clicked", count++);
    }); // now the call back function form a closures with outer scope variable
}

attachEventListners();

// SCOPE DEMO WITH EVENT LISTENERS

// -> we able to see in browser debugger tool on element tab -> event listeners tab

// GARBAGE COLLECTION AND REMOVE EVENT LISTENERS

// event listener are heavy!! they consume memory
// though when program execute done , call stcak is empty but closure varible is taking memory !! ,not free

// when in page lot of closure/ event listners are present then page will be cosume lot of memory

// good practice is remove event listners // so garbage collected

/*
function attachEventListners() {
  let count = 0;

  const btn = document.getElementById("closures_with_event_listner");

  function cb() {
    console.log("counter clicked", count++);
  }

  btn.addEventListener("click", cb);

  // later
  btn.removeEventListener("click", cb);
}
  */