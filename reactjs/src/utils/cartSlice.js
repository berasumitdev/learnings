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
    //  HERE WE DIRECTLY UPADTE THE STATE / MUTATE THE STATE


    // this is a reducer funtion which will have state action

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
