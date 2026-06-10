# EP-11 data is the new oil

important concept -> higher order component

it is a function which takes a componenet and return a componenet - at the end it normal js fn

why it take ?how?

it enhance existing component and return it

we will do hands on on promoted lebel on the restaurent card feture

take exiting card -> according to logic (higher order fn )-> return new promoted lebel restaurent card component

import {image_url} from "../utils/utils"

export const RestaurantCard = (props) => {

console.log(props)

// best practice destructure it alwas
const {resData}=props;

// destructure again
const {info}=resData;

// here props be like props = {
// resData: {
// info: {
// name: "Pizza Paradise"
// }
// }
// }
return (
<div className="restaurant-card">
<img
        src={image_url}
        alt="food"
      />

      {/* inline style given as js object  */}
      <h3 style={{ color: "orange" }}>{info.name}</h3>

      {/* <p>Italian, Fast Food</p> */}

      <p>{info.cuisines.join(", ")}</p>
      <h4>⭐ {info.avgRating}</h4>

      <h4>
        📍 {info.locality}, {info.areaName}
      </h4>

      {/* Total Ratings */}
      <h4>{info.totalRatingsString}</h4>

      {/* Discount */}
      <h5>
        {info.aggregatedDiscountInfoV3.header}{" "}
        {info.aggregatedDiscountInfoV3.subHeader}
      </h5>

      {}
    </div>

);
};

// HIGHER ORDER COMPONENT HANDSON PRACTICE

// veg lable hight order component

// take RestaurentCard component => return enhanced RestaurentCard component
export const withVegLabelHOC=(RestaurantCard)=>{

// return a new component / function which return some peace of jsx

// new component props get in return fn/compoenet

return (props)=>{

    console.log(props)

    return (
      <div className="relative">
        <span className="absolute top-2 left-2 z-10 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-md shadow-md">
          🟢 PURE VEG
        </span>

{/_ destructure props _/}

{/_ resdata={data} _/}
<RestaurantCard {...props}/>
</div>
);
}

}

// CREATE ENHANCED HIGHER ORDER COMPONENT RESTAURENT CARD

const RestaurantCardVeg = withVegLabelHOC(RestaurantCard);

              {data.info.veg ? (
                <RestaurantCardVeg resData={data} />
              ) : (
                <RestaurantCard resData={data} />
              )



        this higher order function is a pure function why? it will not modfy existing card



--------------------------------------------------------
next concept

- controlled and uncontrolled componenet
- lifting the state up

important core thigs all related to data

up application important part ->manage its data 

ui is very static is no have logic  so data layer is 

recat has 2 layer datalayer ui layer 

ui layer is power by data layer very important

if you manage data layer then ui will be perfomnce fast

in this episode how we properly manage data layer


senioer engineer very goood at adta layer


next feture we build
![alt text](image-8.png)


we will make accordion menu based on categroy show hide menu

- accordian header
- accordian body

---
do handson build accordian fromscratch
----------------------



good devloper senior devloper use ![alt text](image-9.png)

flamegerph tool -- learn how to use react dev tool

-------------------
now makeanother feture [very very important]

-- if we open one accodrion,close other 

* previosly oll res catroty mainiatn taion own state


function RestaurantCategory({ data }) {

  const [showItem,setShowItem]=useState(false);

  const handleClick=()=>{
setShowItem(!showItem);
  }


  return (
    <div>
      <div>
        <span onClick={() => handleClick()}>
          ⌄
        </span>
      </div>
      {showItem && <ItemList items={data.itemCards} />}
    </div>
  );
}

export default RestaurantCategory;


how to make the behavio if i opn the one acordion close other categry 

??
[vvi]

*lifting the state up* 

-> we givethe powwer of show/expand list item from RestaurantCategory component to its parent component RestaurantMenu



now RestaurentMenu controll it 

[important interview question]
jargon -> controlled and uncontrolled component

now RestaurentCategory Component will become ontrolled component as it has no its own state insted its parent component RestaurentMenu will controll it


if rescatry controll itself called un-controlled component


  const [showItem,setShowItem]=useState(false);


   <RestaurantCategory
          key={category.card.card.title}
          data={category.card.card}
          showItem={showItem}
        />

        logic is 


      {/* NOW WE IMPLEMENT ACCORDIAN MENU  */}
      {categories.map((category,index) => (
        <RestaurantCategory
          key={category.card.card.title}
          data={category.card.card}
          showItem={index===0 && true }
          // showItem={showItem}
        />


        we are controlling each category based on category index whato show 


        at a time only one cacordian will open 

        we tract index in  astate variable 
        


      const [showIndex,setShowItem]=useState(0)

              {categories.map((category,index) => (
        <RestaurantCategory
          key={category.card.card.title}
          data={category.card.card}
          showItem={index===showIndex ?true:false }


[very very inmportant concept]
but how we call function?
          
can child modify state variable?? --directly not possible indirectly possible


          {/* PARENT CONTROL COMPONENT */}
      {/* NOW WE IMPLEMENT ACCORDIAN MENU  */}
      {categories.map((category,index) => (
        <RestaurantCategory
          key={category.card.card.title}
          data={category.card.card}
          showItem={index===showIndex ?true:false }
    setShowIndexFn={()=>setShowIndex(index)}
          // showItem={showItem}
        />




function RestaurantCategory({ data,
  
  showItem,

  // passing parent function
  setShowIndexFn
}) {


  // state varibel will control to show itellist show or hide
  // const [showItem,setShowItem]=useState(false);


  // LIFTING THE STATE UP
  const handleClick=()=>{
// setShowItem(!showItem);

setShowIndexFn();


  } we ndirct trigger function calling that sethe cuurent index of accordion


  important interview question--please good atthis concept---bythis concept advance concept we understnd lifting the state up

https://react.dev/learn/sharing-state-between-components


but one bug is there -- if we click on the sane accordion whic is alredy opn i acnt close it

setShowIndex((prevIndex) => {
  return prevIndex === index ? null : index;
});

React automatically passes the current state value into the callback.


-------------------------------------
upcoming lecture ------ react context api - handle data 

--------------------------------------
props drilling
-------------------------------------


when application big passing data is one comp to one cop hard

-- react data flow one direction stream 


we haveto pass through ech child component parent(dummy data)->child1>child2->child3->fincl child(dummy data)


in noot a godd way pass props drilling doen -> concept props drilling

https://react.dev/learn/passing-data-deeply-with-context

ye swe haveto use props .. it very important thigs but props drilling w ehaveto avoid .. 1 2 level is okey ... but large applictaion --

we need some global data any plec anyone  can access data-> recat give super power react context 



-- use case
- logged in data user information use in many places 
- app theme 
there is some data we nee in mayplace anywhewe in app fo that we haveto uee context


central store -> resolve props drilling

one way to resolve is context api


--------exmaple
UserConext ==> give loggeed in user information



import { createContext } from "react"

const UserContext=createContext({
  loggedInUse:"Default User"
})


export default UserContext;



react give us a hook to accces context


// get context valus
const data=useContext(UserContext);

paass what context value we wanto get

wecan crete multile context

// get context valus
const data=useContext(UserContext);

console.log("contextdata",data)
contextdata {loggedInUser: 'Default User'}

should we give lla data to context then we not nee dtpropes? no not when data require many places then use

[IMPORTANT]
but in calss based component if we wnato use context.. there is no hooks then how we use?
we cant use useContext();

how to use there?

WHEN WE CREATE CONTEXT GIVE GIVE POWE OF CONSUMER ALSO

2 way we can get/consume data from context -> useContext() new fn way



other way <UserContext.Consumer>


we havet wriet jsx 
call a callback 

{
  (data)=>console.log("context consumer data",data)
}

</UserContext.Consumer>

context consumer data {loggedInUser: 'Default User'}


thats how we can do in  class based componenet

componentWillUnmount(){
   console.log("parent component will unmount call just befor component remove from ui");


   clearInterval(this.timer)
}

  // render method return some jsx
  render(){

    console.log("--parent render call--");

    console.log("api-data",this.state.githubData)


    return (
      <div className="user-card">
        <div>
          Logged in user from context:

          <UserContext.Consumer>
            {
              (context_data)=>{
                console.log("context consumer data",context_data)
              
                return <h1>{context_data.loggedInUser}</h1>;
              }
            }
          </UserContext.Consumer>
        </div>
        <h2 className="user-title">Class Based User Card</h2>

        <h4>Class based state-- count: {this.state.count}</h4>
-------

REAL LIFE ANALOGY

how to chage /modify data the context


like after login replece acutl data to loggedInUser data


// MOCK UPDATE/MODIFY THE CONTEXT STORE DATA
const [userInfo,setUserInfo]=useState();

useEffect(()=>{

  // mock user data
  const data={
    name:"sumit bera"
  };

  setUserInfo(data.name)


  // how doe we pass the new-data to context store?

  // -- we have to sue context provider
},[])



    // wh haveto wrap whole app with provider
    <UserContext.Provider value={{loggedInUser:userName}}>
      <div className="app">
        <h1 className=" text-red-500 underline ">Tailwind CSS use PostCss</h1>
        <Header />
        <Outlet />
        <Footer />
      </div>
    </UserContext.Provider>

if we jsut wrap with oly hedy only heder update other place us edefault vaue of context store


      <div className="app">
    
       <UserContext.Provider value={{loggedInUser:userName}}>
        <Header />
    </UserContext.Provider>
        <Outlet />
        <Footer />
      </div>

we can use for a specfic portion


hw can do nested provider??

 <UserContext.Provider value={{loggedInUser:userName}}>
    <div className="app">
      
       <UserContext.Provider value={{loggedInUser:"elon mask}}>
        <Header />
    </UserContext.Provider>
        <Outlet />
        <Footer />
      </div>

       </UserContext.Provider>


       is this evn correct

      ?

  yes this is parfectly valid code  

  wrao part use specific value

  ----------------------------

  another super power of context

  in a input field if we cahge any value we want live update in context api store 

  [very important concept]

    <UserContext.Provider value={{loggedInUser:userName,setUserName}}>  we can apss the function from applyout



  we can pass the funtion 

  const {loggedInUser,setUserName}=useContext(UserContext)

     <input
          type="text"
          placeholder="updated value..."
          value={loggedInUser}
          onChange={(e) => {
setUserName(e.target.value)

          }}
        />



this update applace wrap inside provide ---


evn the file import as lazy import still we cna gethet upadte velu to anyehwre 



we can use small mid size app no need to use other data manage ment libery

it svery power ful 


differnce between redux and context ??
