// ep 7 finding the path note - learning date 3 jun 2026


- we make different pages 

knoledge heavy season

routing

deep dive in hooks

important part of use Effect hook -> utility fn react library


useEffect(cb(),[--depnedency array--])


[important interview question]

whan use effect called?? 

cb fn id mandetory but depndency array is not mandetory



- dependecy array chaging the behavior of useEffect


case 1
if we dont put dependency array in useEffect then 


useEffect(function cb(){

})

useEffct  call after every time component render 

if for any reson like for useState header componnet rerender then again useEffect called 

** it is the default beahvir **


case 2 - with dependency array is empty []

useEffect(function cb(){

},[])


- uf call aonly in initial render -- ** just once **




case 3 - dependency array with varible

useEffect(function cb(){

},[btnName])


- useEfeect will call whanevere the depndency arary variable chages


// few more things in useState

- never create useState hook out side componennt body -get error

- try to write hook at top of component - good practice

- name create useState hook in if else condition - inconsistnacy
- dont do in loop function also

// ------------------routing section----------------

react-router-dom library

npm i react-router-dom

/about -> should redirect about page

go root file App write routing config

// routing configuration 


// tell what should happpen on this path 

// recat itself tell to use createBrowserRouter
const appRouterConfig=createBrowserRouter([

  // take list of path object

  {
    path:"/",
    element:<AppLayout/>
  },

  // if path is /about load about component

  {
    path:"/about",
    element:<About/>
  }


])


// now we have to provide configuration to dom
// importent componenet requre from recat-router-dom


react_dom_root.render(<RouterProvider router={appRouterConfig}/>)


there is many way excep createBrowserRouter to create routing  but recat prefere this in doc mention just aware of this


--

work hard sumit -- you for gou your gole

----------------------


one thing if we call such a path that we dont mention in config we get 404 error -- why handle the error and ui page -- that is react router dom 
installHook.js:1 No routes matched location "/a" 
installHook.js:1 Error handled by React Router default ErrorBoundary: 
ErrorResponseImpl {status: 404, statusText: 'Not Found', internal: true, data: 'Error: No route matches URL "/a"', error: Error: No route matches URL "/a"
    at getInternalRouterError (http://localhost:1234/reactjs.f72d0…}

    -- we make our own error page


  {
    path:"/",
    element:<AppLayout/>,
    errorElement:<Error/>
  },
 recat router dom now sow custom error page

 // important 

 react-router-dom give a important hook 

 useRouteError();

 -- using this what we can do?

 it give more information about error

   const error=useRouteError();

  console.log("from hook",error.error.message)

  we can give detail error from this hook return object (better way to handle error)

  // now we handle subroute /children routes