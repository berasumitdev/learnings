# ep 3
-- parcel is beast 

creating scripts npm run dev -> npx parcel index.html

build -> npx parcel build index.html

we dont haveto write manually -- industry standard way to run project 


what is dom elemnet ? what is react element ->

React.createElement("h1",{--attribute object-- id:"heading-elem"},"hi i am h1");

react element is !== html element 

react element is just a object!


when we render this element in dom it becomes html element!!

how we creat root?

root = document.getElementById("root");

rootDOM=ReactDOM.createRoot(root);

rootDOm.render(--react-element--);


// it will replace everything in root when it render


react.createElement is not easy way create element 
// when react was build the core way to write elemnet , not dev friendly 

// to help dev..  facebook dev build jsx .. it is easier way to write 

// but jsx is not part of react (jsx and react is separate)

// earlier html -markup ,js is logic jsx-> html+jslogic  
// this is parfect valid jsx
const jsxHeading=<h1>hiii jsx element heading 1 this is </h1>
!! VERY VERY IMPORTANT
// jsx is not html -- many people thing it is html in js,
// it is html like syntax 

when this peace of code when execute --> it convert to react element object!!


const reactELEM = React.createElement(
  "h1",
  { id: "h1-elem" },
  "hiii jsx element heading 1 this is",
);

// this is parfect valid jsx
const jsxHeading=<h1 id="h1-elem">hiii jsx element heading 1 this is</h1>


console.log("react ELEM",reactELEM)
console.log("JSX",jsxHeading)

// jsx is not html -- many people thing it is html in js,
// it is html like syntax 

// how?
// {
//     "id": "h1-elem",
//     "children": "hiii jsx element heading 1 this is"
// }
// {
//     "id": "h1-elem",
//     "children": "hiii jsx element heading 1 this is"
// }

// both will print same object


jsx is human friendly 


lets talk about jsx little bit

does jsx valid js code?

this it not valid js because jsx not understsnd js engine 

js engine understsnd ecma script pure javscript! browser understsnd 

not valid pure javascript

then how this code even working -- parcel doing !! beast 


before even code goes to js engine jsx transpiled , converted to,

who will do transpile ? parcel nono -- babel !!! now we understsnd whwy bable use inuniverse!!

babel will quickly transpile /converet which react react -dom ,js engine understand   
![alt text](image.png)

babel super hero!
jsx code convert to React.createElement -> it wil js object -> then html elelment


// babel do lot of thinks 

many older version browser dont understsnd latest js 
it also convert and make js supportable for older browser


if we haveto give attribute in jsx we haveto give in camelCase

hw: go find check what are the attribute presnet in jsx like for image 


// more superpower of jsx

// now most important things react componnets

we heard everything in react is componet whet is component

component is 2 type
- functional component (new way) - use js function
- classbased component (older way) - use js class

what is react functional component? --- just normal js function (relax)
-- which just return somme peace of jsx or react element write in Capital


what is diff between jsx and functional component?
both doing same thing 


what is component composition?? 

last part of ep 3

can we use normal js fn instead of arrow fn ? yes

how to put element in side a component?

amazing superpower of jsx in jsx anywhere {--inside we can write an js code--}
const Acomp=()=>(
  <>
  <h2>hello {n+2}</h2>
  </>
)

we can compose anything to naything jsx is powerful

few cool things -->
 what if attacker send some malacious data via api ... in jsx ..then the malacios code will run js code ? does it run

 -- crossiste scripting attack -- steal localstorage cookies ! lot ofthigs can do 

 -- jsx takes care of this kind of data -sanaitize data- it prevenet cross site scripting attack

 https://medium.com/@sohammehta56/how-jsx-prevents-cross-site-scripting-attacks-23fe2646a8af