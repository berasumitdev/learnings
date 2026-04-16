// 🔥 DEEP DIVE INTO CLOSURES WITH setTimeout

function func1() {
  var i = 1;

  setTimeout(function () {
    console.log(i);
    // ✅ This callback forms a closure with variable 'i'
    // It remembers reference to 'i' from its lexical scope

    // 🔥 setTimeout behavior:
    // - Takes this callback function
    // - Registers it in Web APIs with a timer
    // - After timer expires → moves to Callback Queue
    // - Event Loop pushes it to Call Stack when it's free

  }, 3000); // JS does NOT wait here (non-blocking)

  console.log("deep dive in to closures");
  // This runs immediately (before setTimeout)
}

// func1();



/* ========================================================= */

// 🔥 PROBLEM: Print 1 to 5 with delay

function func2() {
  for (var i = 1; i <= 5; i++) {

    setTimeout(function () {
      console.log("CALL BACK ", i);
      // ❌ All callbacks share SAME 'i' (because var is function scoped)
    }, i * 1000);

    console.log("FOR LOOP ", i);
  }
}

// func2();


/*
Expected:
CALL BACK 1,2,3,4,5

Actual Output:
CALL BACK 6 (5 times)
*/


// ❌ WHY THIS HAPPENS?

// - 'var i' is function scoped (NOT block scoped)
// - Only ONE shared 'i' exists
// - Loop runs fast → i becomes 6
// - All callbacks execute later and use SAME reference

// 👉 Closure does NOT copy value
// 👉 It keeps reference to same variable

// So all callbacks print: 6



/* ========================================================= */

// ✅ FIX 1: Using let (Block Scope)

function func3() {
  for (let i = 1; i <= 5; i++) {

    setTimeout(function () {
      console.log("CALL BACK ", i);
      // ✅ Each iteration gets NEW 'i'
    }, i * 1000);

    console.log("FOR LOOP ", i);
  }
}

// func3();


// 🔥 WHY THIS WORKS?

// - 'let' is block scoped
// - Each loop iteration creates NEW variable 'i'
// - Each callback closes over DIFFERENT 'i'




/* ========================================================= */

// ✅ FIX 2: Using Closure (without let)

function func4() {
  for (var i = 1; i <= 5; i++) {

    function closeFunction(x) {
      // ✅ 'x' is a new variable for each call

      setTimeout(function () {
        console.log("CALL BACK ", x);
        // closure formed with 'x' (NOT 'i')
      }, x * 1000);
    }

    closeFunction(i); 
    // pass current value → creates separate closure

    console.log("FOR LOOP ", i);
  }
}

func4();


// 🔥 WHY THIS WORKS?

// - Each call creates new 'x'
// - Each callback closes over its own 'x'
// - No shared reference problem



/* ========================================================= */

// 🔥 FINAL INTERVIEW NOTES

// 1. Closures store REFERENCE, not value
// 2. var → function scoped → shared variable → bugs
// 3. let → block scoped → new variable per iteration
// 4. setTimeout → async → executes after loop finishes
// 5. Event loop controls execution order

// 💡 One-line:
// "Problem happens because all callbacks share same variable reference due to var scoping."