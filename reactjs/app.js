import React from "react";
import ReactDOM from "react-dom/client"

import  Header  from "./src/components/Header";
import { Body } from "./src/components/Body";
import { Footer } from "./src/components/Footer";

console.log(<Footer/>)
const AppLayout=()=>{
  return (
   <div className="app">
    <Header/>
    <Body/>
    <Footer/>
   </div>
  )
}


const target_root_elem=document.getElementById("root");
// create root
const react_dom_root=ReactDOM.createRoot(target_root_elem);

react_dom_root.render(<AppLayout/>)