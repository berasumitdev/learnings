/*
====================================================
call, apply, bind - Short Notes
====================================================

All three methods are used to control the value of "this"
and allow function borrowing.
*/

const person1 = {
  name: "Sumit",
};

const person2 = {
  name: "Anwesha",
};

function printDetails(age, city) {
  console.log(this.name, age, city);
}

/*
====================================================
1. call()
====================================================

- Invokes function immediately
- Arguments passed one by one
*/

printDetails.call(person1, 25, "Kolkata"); 
// Output: Sumit 25 Kolkata

printDetails.call(person2, 23, "Delhi"); 
// Output: Anwesha 23 Delhi


/*
====================================================
2. apply()
====================================================

- Invokes function immediately
- Arguments passed as array
*/

printDetails.apply(person1, [25, "Kolkata"]); 
// Output: Sumit 25 Kolkata

printDetails.apply(person2, [23, "Delhi"]); 
// Output: Anwesha 23 Delhi


/*
====================================================
3. bind()
====================================================

- Does NOT invoke immediately
- Returns a new function with bound "this"
*/

const boundFn1 = printDetails.bind(person1, 25, "Kolkata");
boundFn1(); 
// Output: Sumit 25 Kolkata

const boundFn2 = printDetails.bind(person2, 23, "Delhi");
boundFn2(); 
// Output: Anwesha 23 Delhi


/*
====================================================
Key Differences
====================================================

call  -> executes immediately, args as comma
apply -> executes immediately, args as array
bind  -> returns new function, executes later

====================================================
Common Use Case
====================================================

Fix "this" loss
*/

const obj = {
  name: "Sumit",
  print: function () {
    console.log(this.name);
  },
};

const fn = obj.print;

fn(); 
// Output: undefined (this lost)

const fixedFn = obj.print.bind(obj);
fixedFn(); 
// Output: Sumit
