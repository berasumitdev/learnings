import React from "react";
import ReactDOM from "react-dom/client"

import  Header  from "./src/components/Header";
import { Body } from "./src/components/Body";
import { Footer } from "./src/components/Footer";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import About from "./src/components/About";
import Contact from "./src/components/Contact";
import Error from "./src/components/Error";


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


// routing configuration 


// tell what should happpen on this path 

// recat itself tell to use createBrowserRouter
const appRouterConfig=createBrowserRouter([

  // take list of path object

  {
    path:"/",
    element:<AppLayout/>,
    errorElement:<Error/>
  },

  // if path is /about load about component

  {
    path:"/about",
    element:<About/>
  }

  ,

  {
    path:"/contact",
    element:<Contact/>
  }


])



const target_root_elem=document.getElementById("root");
// create root
const react_dom_root=ReactDOM.createRoot(target_root_elem);

// react_dom_root.render(<AppLayout/>)


// now we have to provide configuration to dom
// imponenet componenet requre from recat-router-dom


react_dom_root.render(<RouterProvider router={appRouterConfig}/>)
