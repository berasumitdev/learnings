import { useContext, useEffect, useState } from "react";
import logo from "../../asset/download.jpeg"
import { Link } from "react-router-dom";
import NetworkStatusPill from "./NetworkStatusPill";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";
const Header = () => {

  console.log("header render")

const arr=useState("Login")

const[btnName,setBtnName]=arr;

useEffect(function cb(){
  console.log("useEffect Called without dependency array")
})


useEffect(function cb() {
  console.log("useEffect Called with empty dependency array");
},[]);

useEffect(function cb() {
  console.log("useEffect Called with dependency array --");
}, [btnName]);





// get context valus
const data=useContext(UserContext);

console.log("contextdata",data)
// contextdata {loggedInUser: 'Default User'}



// get cart data from redux store 
// now we subscribing to the store using selector 

// this give access to the store but we haveto tell whice slice we need 
const cartItems=useSelector((store)=>store.cart.items)

console.log(cartItems)

  // let btnNam="Login" 
  return (
    <div className="header">
      <div className="logo">
        {" "}
        <img src={logo} alt="logo" />
      </div>

      <div className="nav-items">
        <ul>
          <li>
            <NetworkStatusPill />
          </li>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About us</Link>
          </li>
          <li>
            <Link className="font-bold" to="/cart">Cart ({cartItems.length} items)</Link>
          </li>

          <li>
            <Link to="/grocery">GROCERY</Link>
          </li>

          <li>{data.loggedInUser}</li>
          <button
            onClick={() => {
              // btnNam="Logout"
              // console.log(btnNam)

              btnName === "Login" ? setBtnName("Logout") : setBtnName("Login");
            }}
          >
            {btnName}
          </button>
        </ul>
      </div>
    </div>
  );
};


export default Header