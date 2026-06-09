ep 5 let get hooked

why do even we need even react? give super power to build large scale optimized production ready app 

// best practice write seperate code file for separate component

 src folder


// feature based floder structure

// standard 
src
- components

react does not recomanded anything

dont overthink!

some people write jsx we can write js extension also

keep it simple

2 way we can export
- default export (single export) 
- named export (export multiple thing)

module cant have multiple export default

we use export default Heder component

import like [import Header from "../.."]

or like export const Header {

}

import {Header} from "./.../../"

when evere we need some hard coded data dont use in component file 

commpon paractice is use constsnts file or utils file use this (use all accreoss app)


can we use named export and default export from same file?

now move to hook make website dynamic

--
feat  add a button which will show to rated button which star is> 4 (filter feature)

how we do click handler (onclick event) in react

[note]* psss attribute onClick which will take a call abck function 

event handler in react

!! important


if the resList will change based on that ui will show

resList.map((data,index)=>(<Comp/>))


onClick we have to write filter list

data layer -> ui layer

    <button onClick={(e)=>{

      console.log(e);


      // filter the resList on filter button click and update the variable
     resList= resList.filter((data)=>(data.info.avgRating>4.5))

     console.log("after filter",resList) // data upadted but ui layer not upadated
    }}>Top rated restaurant</button>

    data is filtered but ui not upadted why?


    how do i update ui?

    resList prv have 8 obj but after filter 3

[MOST important thing]

    - here how react come and-  exact problem react solve (other framework like vue / angular) 

    - react is fast because react is fast at dommanupulation
    - it keep data layer and ui layer in sync 

    -- updating the efficient dom manupulation 

    to do this react give superpoer 

    cuurenly the resList normal js variable  ----> make it supser powerful variable react state variable 

    how we create?

    for that use react hook

    we complecate lot of thigs while learing react but it simple


    react hook is normal utility js fn give by react , logic written by react team 

    -- normal js function
    -- facebook dev written 
    -- present in react codebase 

 
2 most important
 - useState
 - useEffect


import useState from react as named import


useState is usued to write state variable 

local state variable scope inside component



const [state, setState] = useState(initialState)


[ALWAYS REMEBER]
very important note when any state variable changes --> react rerender component


-- it will update the ui very quickly , react do it very fast otmized way

-- how production redy large scale app fast optimed -> react is good at dom-manupulation 


-- SUPER POWER OF REACT

- react use reconsiliation alogorithm
- it also known as react-fiber
- how it does ? dom like tree

 suppose 15 card now what will happen my ui chages to filer 15 card to 3 card , 

 -- react create a vartual dom{vvi}
 -- vartual dom is not actual dom

 -- actual dom is <h1>hello</h1>

 -- vartual dom is representaion of actual dom that object (those react element )

 js represention dom object

 {
    "key": null,
    "props": {},
    "_owner": null,
    "_store": {}
}nested object 

-- what is diff algorithm 

it finds out the diff between 2 vartual dom (previous vartual dom and updated new vartual dom)

15 card --> 4 card 

in recat 16 a new 
whole algo come is react-fiber is new way of finding diff old and new dom

like git diff 

once it find the upadte then react update actual dom 


in html findout diff betwwen 2 html is hard but js obj dom element is easy

react will track all component vartual dom

- react does not touch actual dom often 

https://github.com/acdlite/react-fiber-architecture

-- read about incremental rendering
( ability to split the render at chunk at differnt farme )

- react is efficient at dom manupulation

- vartual dom is old concept -- but react use the concept and use it
read about reconsiliation


 many people dont undertand 

 - do hard work consistntly
 - challlange interviewer


  // pass in array the default value 
const [filterResList,setFilterResList]=useState(resList) 


!! can you tell it just a array destructuring

const arr=useState(5);

useState fun give array return 

we just destructure on thr fly

console.log(arr) it will give [5,fn]
const [val,setval]=arr;


-- be curious 
- never give up in life when ever challange 
