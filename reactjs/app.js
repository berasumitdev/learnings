import React, { lazy, Suspense, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";

import Header from "./src/components/Header";
import { Body } from "./src/components/Body";
import { Footer } from "./src/components/Footer";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import About from "./src/components/About";

import Error from "./src/components/Error";
import RestaurantMenu from "./src/components/RestaurantMenu";
import UserContext from "./src/utils/UserContext";
// import Grocery from "./src/components/Grocery";

import { Provider } from "react-redux";
import appStore from "./src/utils/appStore";
import Cart from "./src/components/Cart";
import Demo from "./src/components/Demo";

// lazy loading
const Grocery=lazy(()=>import("./src/components/Grocery"))

console.log(<Footer />);
const AppLayout = () => {


// MOCK UPDATE/MODIFY THE CONTEXT STORE DATA
const [userName,setUserName]=useState();

useEffect(()=>{

  // mock user data
  const data={
    name:"sumit bera"
  };

  setUserName(data.name)


  // how doe we pass the new-data to context store?

  // -- we have to sue context provider
},[])


  return (
// REACT-REDUX PROVIDER

<Provider store={appStore}>


{/* 
    we haveto wrap whole app with provider */}
    <UserContext.Provider value={{loggedInUser:userName,setUserName}}>
      <div className="app">
        <h1 className=" text-red-500 underline ">Tailwind CSS use PostCss</h1>
        <Header />
        {/* write some condition to render child route */}

        {/* path = / render body */}
        {/* path = /about render about */}
        {/* path = /contact render contact */}

        {/* we wanto push children over here accordint to route */}

        {/* how? */}

        {/* react router dom give outlet */}

        {/* when path chages out let filled with defin component  */}

        <Outlet />

        {/* <Body /> */}
        <Footer />
      </div>
    </UserContext.Provider>

    </Provider>
  );
};

// routing configuration

// tell what should happpen on this path

// recat itself tell to use createBrowserRouter
const appRouterConfig = createBrowserRouter([
  // take list of path object

  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/about",
        element: <About />,
      },

      {
        path: "/cart",
        element: <Cart />,
      },

      // dynamic restaurant specific menu

      {
        path: "/restaurant/:resId",
        element: <RestaurantMenu />,
      },

      {
path:"/demo",
element:<Demo/>
      },

      {
        path: "/grocery",
        element: (
          <Suspense fallback={<h1>loading..................</h1>}>
            <Grocery />
          </Suspense>
        ),
      },
    ],
    errorElement: <Error />,
  },

  // if path is /about load about component

  // {
  //   path:"/about",
  //   element:<About/>
  // }

  // ,

  // {
  //   path:"/contact",
  //   element:<Contact/>
  // }
]);

const target_root_elem = document.getElementById("root");
// create root
const react_dom_root = ReactDOM.createRoot(target_root_elem);

// react_dom_root.render(<AppLayout/>)

// now we have to provide configuration to dom
// imponenet componenet requre from recat-router-dom

react_dom_root.render(<RouterProvider router={appRouterConfig} />);
