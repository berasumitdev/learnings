import { useContext, useEffect, useState } from "react";
import logo from "../../asset/download.jpeg"
import { Link } from "react-router-dom";
import NetworkStatusPill from "./NetworkStatusPill";
import UserContext from "../utils/UserContext";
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
            <Link to="/contact">Cart</Link>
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