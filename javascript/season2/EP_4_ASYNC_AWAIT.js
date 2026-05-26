// DEEP DIVE INTO ASYNC AWAIT

/*
__topics covered__

1. what is async
2. what is await
3. how async await works bihind the scne?
4. examples of async await with real life analogy
5. error handling
6. interviews
7. async/await vs Promise then/catch
*/

// async is a keyword attach before function make async function

/*

**__how it is diff than normal function__**

by nature async function **always** return a  PROMISE
 __THERE are 2 case__
1. one is either we acn write a promise inside async function and return it -- it is a valid async function

  async function getData(){
  
   const promise=new Promise(
   
   function(resolve,reject){
   
   })

   return promise;
  }

  [VERY IMPORTANT]
2. two is if we dont return anything from async funtion!! just simple value --> async function will automatically wrap in a promise and return promise


async function getData(params) {
  return "sumit"
}

console.log(getData()); // Promise {<fulfilled>: 'sumit'}

*/

async function getData(params) {
  return "sumit";
}

// console.log(getData()); // Promise {<fulfilled>: 'sumit'}

// getData().then((data) => console.log(data)); // actual result: "sumit"

async function getDataPromise() {
  const p = new Promise(function (resolve, reject) {
    resolve("promise resolved");
  });

  return p;
}

// console.log(getDataPromise()); // Promise {<pending>}[[Prototype]]: Promise[[PromiseState]]: "fulfilled"[[PromiseResult]]: "promise resolved"

// getDataPromise().then((res) => console.log(res)); // promise resolved

// now why we use awit with async!!

// async await combo is used to handle promises

// how we handle promises before async await

const promise = new Promise(function (resolve, reject) {
  resolve("promise resolvedDDDDDDDDD");
});

// -------------------old way
function handlePromiseOldWay() {
  promise.then((res) => console.log("OLD_WAY", res));
}

// handlePromiseOldWay();

//----------------using async/await
// the promise we wanto resolve put await keyword before it
async function handlePromise() {
  const val = await promise;
  console.log("HANDLE_PROMISE", val);
}

// handlePromise();

/*
 [IMPORTANT NOTE]

 awiat is a keyword wahich is only used inside a async function and in front of a promise -- to resolve promise 

 if we use outside it will give SyntaxError 

 */

// WHY THE ASYNC / AWAIT IS SO SPACIAL!! [DEEP DIVE]

const new_promise = new Promise(function (resolve, reject) {
  setTimeout(() => {
    resolve("promise resolved after 5 sec...");
  }, 5000);
});

function getNewWayData() {
  new_promise.then((data) => console.log(data));
  console.log("hii..............");
}

// getNewWayData();

/*
 // -> in the above way noemal way when we handle promise  the synchronous code will execute like "hi......." printed then after 10 sec when promise resolved then it call the cb and print the resolved value 

**promise resolved after 5 sec.**.

 
hii..............
EP_4_ASYNC_AWAIT.js:133 promise resolved after 5 sec...

*/

// CASE 1
// [NOW SEE WHAT WILL HAPPEN WHAN WE HANDLE ASYNC AWAIT WAY]
async function handle_new_promise_async_await_way() {
  console.log("-------start-----");

  // JS ENGINE WAS WAITING PROMISE TOB RESOLVED !!!!!!!!!!

  // it will only go to next line waen promise get resolved -- that is the major differnce async/awiat way handle promise
  const val = await new_promise;
  console.log("ASYNC AWAIT WAY HANDLE NEW PROMISE :", val);
  console.log("-------sync code-------------");
}

// handle_new_promise_async_await_way();

/*

here output is -->

-------start-----
EP_4_ASYNC_AWAIT.js:133 ASYNC AWAIT WAY HANDLE NEW PROMISE : promise resolved after 5 sec...
EP_4_ASYNC_AWAIT.js:134 -------sync code-------------

most developer dont know when we handle async await way!  above promise call the sync code prnt "-----start------"

then it wait 5 sec then promise val print then next line print 


next line also wait for promise resolved

*/

// CASE 2
// [WAHT DO YOU THINK WHAT WILL HAPPEN]
// THIS are the interview question you might get tricky [if we call 2 promise]
async function handle_new_promise_async_await_way2() {
  console.log("-------start-----");

  const val = await new_promise;
  console.log("ASYNC AWAIT WAY HANDLE NEW PROMISE :", val);
  console.log("-------sync code-------------");

  const val2 = await new_promise;
  console.log("ASYNC AWAIT WAY HANDLE NEW PROMISE 2:", val2);
  console.log("-------sync code-------------2");
}

// handle_new_promise_async_await_way2();

/*
in this case first  "-------start-----" this will print

after 5 sec both will print
ASYNC AWAIT WAY HANDLE NEW PROMISE : promise resolved after 5 sec...
EP_4_ASYNC_AWAIT.js:172 -------sync code-------------
EP_4_ASYNC_AWAIT.js:176 ASYNC AWAIT WAY HANDLE NEW PROMISE 2: promise resolved after 5 sec...
EP_4_ASYNC_AWAIT.js:177 -------sync code-------------2


because 
*/

// CASE 3

const new_promise1 = new Promise(function (resolve, reject) {
  setTimeout(() => {
    resolve("promise resolved after 10 sec...");
  }, 10000);
});

const new_promise2 = new Promise(function (resolve, reject) {
  setTimeout(() => {
    resolve("promise resolved after 5 sec...");
  }, 5000);
});

async function handle_new_promise_async_await_way2() {
  console.log("-----START-1----");
  const val = await new_promise1; // wait remaining part------------
  console.log("PROMISE 1:", val);
  console.log("-------END-1----");

  console.log("-----START-2----");
  const val2 = await new_promise2;
  console.log("PROMISE 2:", val2);
  console.log("-------END-2----");
}

// handle_new_promise_async_await_way2();

function p() {
  console.log("...hello world...");
}
// p()

/*
here first
-----START-1---- this print afer 
10 sec all remaining part print at a time 

PROMISE 1: promise resolved after 10 sec...
EP_4_ASYNC_AWAIT.js:209 -------END-1----
EP_4_ASYNC_AWAIT.js:213 -----START-2----
EP_4_ASYNC_AWAIT.js:215 PROMISE 2: promise resolved after 5 sec...
EP_4_ASYNC_AWAIT.js:216 -------END-2----

// when we handel promise normal way it not wait, but using awiat it wait
*/

// in await js engine lloks like waiting freezeeng
// js engine -- is not waiting / consumimg memory / occupy callstack
// then how it works?

/*------------------------IMPORTANT----------------------------
---------------------------------------------------------------

// in await js engine lloks like waiting freezeeng
// js engine -- is not waiting / consumimg memory / occupy callstack
// then how it works?




initially -call stack 
then handle_new_promise_async_await_way2() fn come to call stcak ,
cosole.log( );

when it see the await in the fn it suspend the - handle_new_promise_async_await_way2() so that the coll asck can empty and excute other fn
 
// and the promises is resoved meanwhile aftre 5 sec, so the handle_new_promise_async_await_way2()  will come to call stack **again** but it will executing from where it left next it see next awit ..it will suspend the fn (not block the main thread) [js - synchronous single threaded language ] after 10 sec it come to call stack and execute remaining from where it left
*/

/*
first 2 print 
-----START-1----
EP_4_ASYNC_AWAIT.js:222 ...hello world...


then this print
EP_4_ASYNC_AWAIT.js:208 PROMISE 1: promise resolved after 5 sec...
EP_4_ASYNC_AWAIT.js:209 -------END-1----
EP_4_ASYNC_AWAIT.js:213 -----START-2----
EP_4_ASYNC_AWAIT.js:215 PROMISE 2: promise resolved after 10 sec...
EP_4_ASYNC_AWAIT.js:216 -------END-2----

as you can see call stack is empty so it prent next fn ; but it suspend async function!! angin it continue agen promise resolved

[CALL STACK IS NOT BLOCKED]
*/

// how fetch works? // read for interview!!
const API_URL = "https://api.github.com/users/berasumitdev";
async function fetch_api_call() {
  console.log("---fetch call---");
  const Response = await fetch(API_URL); // waiting! fn suspended

  // fetch fn fetch()=> give a promise => give Response Object => Readble stream => convert response body to json => how we convert Response .json => it also give promise!!
  const value = await Response.json();

  console.log(value);
}

fetch_api_call();

/*
in normal way hnadle promise we have a catch block


in async / await we handle using try-catch block
wrap await code inside try / catch block

*/

/* -----------------EXAMPLE-----------------------

const API_URL="https://api.github.com/users/berasumitdev"
async function fetch_api_call(){

  console.log("---fetch call---");

  try{
  
  }
  const Response=await fetch(API_URL); // waiting! fn suspended

  // fetch fn fetch()=> give a promise => give Response Object => Readble stream => convert response body to json => how we convert Response .json => it also give promise!!
const value=await Response.json();

console.log(value)


}catch(err){
console.log(err)
}

}


fetch_api_call()


// another way to handle error some people use old traditional way
// as we know async function return a promise

fetch_api_call().catch((err)=>console.log(err))

*/

/*

----------------INTERVIEW QUESTION-------------------

1. what is async/await

async is a keyword whiach is used with a function and explain detail
// await is a keyword used only inside async fn to handle promises; tell behind the scne/ in depth


async/await vs promise then/catch

async await (syntax - sugar) it use behind the scne js use then catch

// both are good but using async awit we not have to handle promise chaining

*/


/* ------------------------------------------------------------------------
// i have a question whan we use async await to handle promises why it susspend the next code ? but i heald it susopend function untill promise resoleve or reject but dont blaock call stck how i undestand this
Short Answer

await pauses ONLY:

the async function execution

NOT:

entire JavaScript thread
browser
event loop
call stack permanently

JavaScript can continue running other tasks.

Mental Model

Think:

await = "pause this function and continue later"

NOT:

"freeze entire JavaScript engine"
Example
async function test() {
  console.log("1");

  await fetch("https://api.com/data");

  console.log("2");
}

console.log("start");

test();

console.log("end");
Output
start
1
end
2


*/
