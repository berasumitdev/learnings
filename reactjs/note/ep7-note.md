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

  // now we handle sub-route /children routes


- noW we face one problem that is , if i go to about or contact page then 

we not able to see header or footer 


to do this kind of functionality we haveto create children layout of applayout

about contact is children of applayout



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
        path: "/contact",
        element: <Contact />,
      },
    ],
    errorElement: <Error />,
  },

  const AppLayout = () => {
  return (
    <div className="app">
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
  );}

  // we not bale to see Outlet in html? no basiclly it replace the outlet

  we reuse header also


  -- now link it 
     <li>About us</li>
          <li>Cart</li>

many people think it easy we use anchor tag 
how we crete crete anchor tag and 

  <a href="/about">About us</a> it works 
  but One important think to be noted when we use react 

never use use anchor tag why not use? when we use anchor tag -> whole page refreshed

-> we can navigate to diff page without reload react give power 

it is super power give by recat ruouter dom Link 

  <Link to="/contact">Cart</Link>

  now without page refresh (huge parformance improvement ) super super powerful 
(informative)
  in html link show as anchor tag 

  it just changing the component

  header will stay as it is only body replece with contact


  thats wahy we call single page application ( it a single whole page) everything is component only componenent rerender

  so thats why never refresh the apge -- website not reload 

//------
  2 type of routing in web application
  - client side routing
  - server side routing

diff between 2?


1. Server-Side Routing (Traditional Websites)

When you click a link, the browser sends a request to the server.

User Clicks /about
      |
      v
Browser -----> Server
                 |
                 v
          Generates HTML
                 |
                 v
Browser loads new page
Example
<a href="/about">About</a>

Request flow:

GET /about

Server responds with a completely new HTML page.

Characteristics

✅ SEO-friendly by default
✅ Works even if JavaScript is disabled
✅ Every route makes a network request
❌ Full page reload happens
❌ Can feel slower

Examples
PHP websites
WordPress
Django templates
Laravel
Express + EJS
2. Client-Side Routing (SPA - Single Page Application)

The server sends the application only once.

After that, JavaScript handles URL changes inside the browser.

User Clicks /about
      |
      v
React Router
      |
      v
Changes Component
      |
      v
No Page Reload
Example (React)
<Link to="/about">About</Link>
<Route path="/about" element={<About />} />

When clicked:

URL changes
React renders About component
Browser does NOT reload the page
No new HTML page is downloaded
Characteristics

✅ Very fast navigation
✅ No full page reload
✅ Better user experience
✅ Great for dashboards/apps
❌ SEO needs extra handling (SSR, prerendering, etc.)
❌ Requires JavaScript

Examples
React Router
Angular Router
Vue Router

// now make dynamic page with routing

-- if we click on one restaurent it go to restaurant specific manu in differnt page --- feature 

dynamic routing


      {
        path: "/restaurant/:resId",
        element: <RestaurantMenu />,
      },
 
  const res=useParams(); superpowwer given by react router dom

  console.log("paras res:",res)


//   {
//     "resId": "123456"
// }


speak while you writing code -- interview tip

now how e call api to fetch res menu specific api,

componenent render -> api call after render thrugh use effect -> fetch adta fill -> state varible -> rerender component with upadted data 


i have a question why we do optional chaining

during data destructure
 const categories =
    resMenu?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(
      (card) =>
        card?.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
    );



### Why use Optional Chaining (`?.`)?

It prevents your app from crashing when a property doesn't exist.

### Example

Without optional chaining:

```js
const user = null;

console.log(user.name);
```

❌ Error:

```text
Cannot read properties of null (reading 'name')
```

---

With optional chaining:

```js
const user = null;

console.log(user?.name);
```

✅ Output:

```js
undefined
```

No crash.

---

### In Your React Case

Initially:

```js
const [resMenu, setResMenu] = useState(null);
```

Before API data arrives:

```js
resMenu === null
```

If you write:

```js
resMenu.cards[4]
```

❌ Crash:

```text
Cannot read properties of null (reading 'cards')
```

Using:

```js
resMenu?.cards?.[4]
```

✅ Returns:

```js
undefined
```

and React continues rendering.

---

### Easy Rule to Remember

```text
.  -> "I am sure this property exists."

?. -> "This property may not exist, so don't crash."
```

Example:

```js
user.profile.name      // Must exist
user?.profile?.name    // May or may not exist
```



Link is a special comonet given by recat router dom -> internally it use anchor tag,  

react tract it a link dont refresh but html dont know what is link it use a