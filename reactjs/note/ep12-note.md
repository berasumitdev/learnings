# EPISODE 12 - LETS BUILD OUR STORE - DEEP DIVE INTO REDUX STORE
[very important knoledge heavy season]
----------------------
- lets learn how we will manage data/state of react application through redux store

- redux work in data layer

how we handle the data effectively through redux

- many company use reudx

 many project use redux from day 1 - without thinking it mandetory or not 

 - it not mandetory thing [ remember this ] 
 - on large scale appliction where data layer is heavy lot of data related work happen then use redux
- use only when it require/use wisely 

redux is separate library

dont't think it is a part of react

zustand similer like redux

- redux dev tool

redux -> A JS library for predictable and maintainable global state management


there are 2 library from redux team 
1. React-Redux -> bridge between react and redux
2. Redux Toolkit -> The Redux Toolkit package is intended to be the standard way to write Redux logic.

![alt text](image-10.png)


redux toolkit is the latest way to write reudx - we will use it with react-redux - it is now standard way/ good way

what is the diff between vanilla redux and redux toolkit
- problem solved
-- "Configuring a Redux store is too complicated"
-- "I have to add a lot of packages to get Redux to do anything useful"
-- "Redux requires too much boilerplate code"

----------------------
read more about rtk in doc
-------------------------

NOW UNDERSTAND Architecture [vvi -component diagrams ] 

--------------------------

functionality cart page 

-

what is Redux Store ->
it is a kind of a big object - whitch store lot of data in a gloabal central places -> any componenet can acess read/write data here 


--> it is absoluty fine to store lot of data in redux store 
 -> but so that the data becums clusnsy in singe store --> we make *slices*


 slices are the logical separtion 

 - logged in user data store in user slice
 - cart data store in cart slice

-- there is many jargans / terms use whele we learn while we learn reudx -> listen very carefully and practice 

 initally cartSlice will be empty array [ ] -> but if we click on add button then data should add in slice but how???

 redux say we cant directy modyfy the store -> we have to *dispactch actions* -> that call a function -> that will internall upadte /modify the cart

 - this fn known as *reducer function*


 ------- now we will look how we read data from slice/store --------
 - for that we use *selector* - selector give the data (like no of cart items relatime)


 -- another terminology is *subscribe to the store* using selector

as soon as store updated we get data as *selector* subscribing to store we get updated value 

![alt text](image-11.png)

# now we write code to practice it

## steps
- install library
  - npm i @reduxjs/toolkit 
  - npm i react-redux

- build our store 
- connect store to our app (bridge)

- create cart slice
- dispatch (action) (write data)
- selector (read data)



// now we make the redux store for our app 
// configure store is a rtk thing so we use configureStore from rtk


import {configureStore} from "@reduxjs/toolkit"
const appStore=configureStore( 
  {

  }
)

// now we haveto provide the store to the react application like bridge so we use Provider from react-redux library






import { Provider } from "react-redux";
import appStore from "./src/utils/appStore";

<Provider store={appStore}>
    <UserContext.Provider value={{loggedInUser:userName,setUserName}}>
      <div className="app">
        <h1 className=" text-red-500 underline ">Tailwind CSS use PostCss</h1>
        <Header />
        <Outlet /
        <Footer />
      </div>
    </UserContext.Provider>

    </Provider>


 # now create cart slice

 import { createSlice } from "@reduxjs/toolkit";

// we can crete slice use RTK createSlice function which will take some configuretion

const cartSlice = createSlice({
  // we give name of slice
  name: "cart",

  // initial state object  -> which will take initaial value -> like itams is empty array
  initialState: {
    items: [],
  },

  // in reducers object we pass all reducer functions/actions
  // like ad dto cart remove cart clear cart

  reducers: {
    // this is a reducer funtion which will have state action
  
  //  HERE WE DIRECTLY UPADTE THE STATE / MUTATE THE STATE


    // state is basiccaly it have access the initail state
    addItem: (state, action) => {
      state.items.push(action.payload);
    },

    removeItem: (state, action) => {
      state.items.pop();
    },

    clearCart: (state) => {
      state.items.length = 0;
    },
  },
});

// now we haveto export 2 thigs --- this is how redux tell to export
// 1 . is reducer
// 2 . id actions
export const {addItem,removeItem,clearCart}=cartSlice.actions;
export default cartSlice.reducer;


/**
 * why we export like this 
 * 
 * because when the createSlce fn call with configuration object it cteated something like that 
 * 
 * a big bojsct contains actions,reducer
 * {
 * 
 *  actions:{
 *    addItem(),
 *    removeItem(),
 *    clearCart()
 *  },
 * 
 *  reducer:
 * 
 * }
 * 
 * 
 */


# now i heve to upadte the configuration of appStore()

// now we make the redux store for our app 


import cartReducer from "./cartSlice"

import {configureStore} from "@reduxjs/toolkit"
const appStore=configureStore( {


  // app store has also a reducer

  // this reducer fn responsible  for update appStore

  // it consists all small reducer from each slice
  reducer:{

    cart:cartReducer,
    // user:userReducer,

  }

}
)

export default appStore;

# now all setup -- how e get the value form hook - 
- it is a selector 

we haveto use useSelctor() -> it is a hook give n by react-redux library


// get cart data from redux store 
// now we *subscribing* to the store using selector 

// this give access to the store but we haveto tell whice slice we need 
const cartItems=useSelector((store)=>store.cart.items)

 <Link className="font-bold" to="/cart">Cart ({cartItems.length} items)</Link>

 # now how we update the actual value => on click of ad to cart button

  we haveto dispatch an action

  import {useDispatch} from "react-redux"
import { addItem } from "../utils/cartSlice";



  // for that we need a hook
  const dispatch=useDispatch();


  const handleAddItem=()=>{

    // dispatch an action -> addItme
// what ever the data we pass that will go as action.payload
    dispatch(addItem("pizza"))


    /* basically internally rdux convert this lsike an object like this  

    {
      actions:"pizza"
    }

    this use in slice reducer fn =>action.payload
    */

  }

 #  a smmall homework
 # findout the differnce betweeen 3 varient

   onClick={handleAddItem}>
   onClick={()=>handleAddItem(item)}>
   onClick={handleAddItem(item)}>
