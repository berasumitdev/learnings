// deep dive to promises
/*
 let suppose we are building a ecommerse website  
const cart=["show","phone","laptop"];


// THIS OPERATIONS ARE ASYNCHRONOUS -- menas we dont know how much time it will take and OPERATIONS ARE DEPENDENT ON EACH OTHER
createOrder(cart) // give order id return

proceedToPayment(orderId) // tx id return 

// WE HANDLE USEING CALLBACKS FOR THIS ASYNC OP.

createOrder(cart,function(){
  proceedToPayment(orderId);  // but it has issue // callback hell & inversion of control
})
*/

//////////////////////////////////PROMISES///////////////////////////////////

/*

// now what is promise

const promise=createOrder(cart);

--> it will async operation will return a promise emaoty object with data undefined like--> {data:undefined}

and it continue execute line of code once async opration done let suppose 5 sec it take it fille the promise object with return data

{data:orderid}

next how we will call dependency api

promise obj has then method, which will tak call back function --> 

promise.then(function(){
  proceedToPayment(orderId)
})

--> thats how we handle async task
*/

/*
how promises is better than call back way handle async task 

--> call back way we blindly give dependency fn which give inversion of control

but in promise way we attch the call back function to promise object when the promise object full fill the data than it **automatically call** call back function

--> previosly there is no garrenty how many time or even call the call back function 

but in promise way js give gurrenty it will definately call call back fn only once if promise data full fill
*/

// REAL PROMISE EXAMPLE

const Github_api = "https://api.github.com/users/berasumitdev";

// fetch() return as promise
const user = fetch(Github_api);

console.log(user);

/*
 initially -> 
user
: 
<value unavailable></value>

as soon as the line execute -->
user
: 
Promise
[[Prototype]]
: 
Promise
catch
: 
ƒ catch()
constructor
: 
ƒ Promise()
finally
: 
ƒ finally()
then
: 
ƒ then()
Symbol(Symbol.toStringTag)
: 
"Promise"
[[Prototype]]
: 
Object
[[PromiseState]]
: 
"pending"
[[PromiseResult]]
: 
undefined

*/

// state of a promise -> initially -> **pending** after async operation state is **fulfilled** or **rejected**

// and retun data store in-> PromiseResult

// why in console i get
// Promise {<pending>}[[Prototype]]: Promise[[PromiseState]]: "fulfilled"[[PromiseResult]]: Response</pending>

// state is fulfilled but show pending obj

// why this is heppne because of browser as js execute fast, it doesnot wat for anyone whan it execute log then the promise is pending but aftre sometime promise obj is fulfilled so it show fulfilled state

// attach callback
user.then(function (data) {
  console.log(data);
});

//Response {type: 'cors', url: 'https://api.github.com/users/berasumitdev', redirected: false, status: 200, ok: true, …}body: (...)headers: Headers {}ok: truestatus: 200type: "cors"url: "https://api.github.com/users/berasumitdev"[[Prototype]]: Response

// promise object is immutable **
// we can pass the promise obj here and there any where code , and it cantnot be mdified\

/*

 ans question in interview

 what is promise?

 -> promise obj is a place holder which will be filled later with value from a async operation
 
 ..> container for future value

 --> mdn docs! -> the promise object represents the eventual completion or failure of an asynchronous operation 


 */

// now we understand how we handle inversion of control but how we handle callback hell or pyramyd of doom
// using **promise chaining**

// we wasnt pass down the chain -- alws rememeber when we caing use return (dont forget) ! many dev use arraow function

// now code grows vertically not horizontally
createOrder(cart)
  .then(function (orderId) {
    return proceedToPayment(orderId);
  })
  .then(function (txID) {
    return showOrderSummary(TxId);
  })
  .then(function (txId) {
    return upadateWallet(txId);
  });
