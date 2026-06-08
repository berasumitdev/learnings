# ep 9 - optimizing our app

// how we can make our app performance good, light weight , optimized , clean , berrter?

- [new concept] custom hooks
- single responsibilty principle 
 --- each component has single responsibility 
 -- modularity code -> more maintainable , testable, reusable 
 - break code in small piecaes (utils, components) 
 [custom hook]
hooks are normal utility fn -> few hook give by react library -> useSate
- we just abstruct responsibilty from component


- create custom hook is not mandetroy thigs but its very good practice

-- we will do hanshon / create custom hook in RestaurantMenu component

always create hook in separate file with nameing convention useHook.js like in utility / hooks folder ->  react understand this naming convetion 

hook is a normal js utilty fn ;  -- which has some responsibility 


like ----------------


export default function RestaurantMenu(){
 
  const res=useParams();

  console.log("paras res:",res)


  const [resMenu,setResMenu]=useState(null);



  useEffect(function cb(){
fetchResMenu();
  },[])

  async function fetchResMenu(){


    const data = await fetch(
      `https://namastedev.com/api/v1/listRestaurantMenu/${res.resId}`,
    );

// readble stream

const json=await data.json();

setResMenu(json.data);


  }


-- if we wnato to abstruct  the responsibility and write the logic in hook 

like--> useRestaurantMenu(resId){


  return  resMenu;
}

always approch / think when we wriet custom hook -> 
1. what is responsibility,
2. what is param take,
3. what it return
```
  import { useEffect } from "react";

  const useRestaurantMenu = (resId) => {
    // local state variable for hook
      const [resMenu,setResMenu]=useState(null);


    // fetch data
    useEffect(function cb() {
      fetchData();
    }, []);

    async function fetchData() {
      const data = await fetch(
        `https://namastedev.com/api/v1/listRestaurantMenu/${res.resId}`,
      );
      // readble stream
      const json = await data.json();
      setResMenu(json.data);
    }

    return resMenu;
  };


  export default useRestaurantMenu;
```


this kind of approac concept you should know as a senior devloper


-- now we make a custom hook feture check - network online offline feture 

now how we make?

useOnlineSatus(){

  1. not take any param
  2. logic check internet
  3. return online -> true/false
}


# how to make performance of app increase more ->


parcel bundle application -> means bunled all fine make one js file

is is good one js file ? 

- size of js file will be increase - based on how many componet present in js file bundle

-- wne we build large scale production ready application we have to take care [important] this note -> crete small chunks of file, othere wise the webpage take lot of time to load

how e can do smaller js file chunks?

- smaller bundler of the files ->
 process name as 
 - code splitting /app chunking/ dynamic bundling/ lazy loading/ on demand bundling


 - this conceps help scale project important for fornend senior role

 bundle can we do for particuler logic like for hotel in makemytrip we can bundle it for flight we can bundle one chunk


 we do a hands-on for this feature 

 let suppose in our restaurent web app we have a new grocery feture -> it is a whole big component separate we wanto bundle separately 

 [VVI]

 now we  {
        path: "/grocery",
        element: <Grocery />,
      }, do import as lazy loading /on demand loading initailly the js bundle code not caontains grocery code when we go to grocery page then only it loag grocery code in separte chunck bundle


      how we do?

      react give named export lazy function

      lazy will call a callback function which will call import function which will take path of component

      lazy (()=>import())

      ![alt text](image-7.png)

      const Grocery=lazy(()=>import("./src/components/Grocery"))


      why we use suspence

      react try to show grocery componet but it take 12 sec to laod that middle stste cause error so we haveto use <Suspence> componenet we jst wrap the lazy loading component and give a fallback like loading state , if we dont found the code then whato show like 
fallback take jsx
         {
        path: "/grocery",
        element: (
          <Suspense fallback={<h1>loading..................</h1>}>
            <Grocery />
          </Suspense>
        ),
         } untill loading middle state fallback show



         this small code make the app performance, fast optimized, light weight, 
this conceps important as senior work hard sumit , dont forget your gole , you can build lage scale perfromec web app you have knolegde ,  

this knoledge is very important