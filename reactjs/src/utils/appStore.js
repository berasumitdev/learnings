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