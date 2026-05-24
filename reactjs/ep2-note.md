// above code is not production ready wh have to bundle it 

react it self can do production redy -- there are lot of other packages software make production ready

-- npm -- manages packages but not node package manager -- one ofthe biggest package manager 

-- package.json is the configuration for npm
-- packages  === dependencies
-- npm will taks all packeages version etc in package.json file


-- most important package is "bundler" make production ready caching bundle -- webpack , parcel , vite

-- create recat app use webpack bundler  behind the scne
-- we will use parcel

--parcel is beast (one of the best -- ignite our app )


there are two type of dependencies 

-- dev dependencies (require in development phase)
-- normal dependencies (use in dev ans well as production)

npm i -D parcel (-D is because we use a dev depencies in development only)


"^2.16.4" -- what ^ and ~ in package. json ???

if tommorow a minor upgrade come 2.17.0 it will automatically update minor update

but ~ will update major version !! (best use ^ )

what is package-lock .json?

-- keep track exact version of package in package-lock.json
-- integrity what is hash?? 
-- locally ruuning but not run in production what wevre in local ensure in production also same 

-- what is nodemodule?

fetch all code from npm and store in nodemodule (like database)

why so many packges install?
-- transative dependenci-- package dependent on other packages!!

-- parcel use bable , browserlist


-- each packages has individual package .json they have dependencies and devdepencies

-- remeber track packge.json and package-lock.json to recreate node module but dont put nodemodules

-- now i install  react as package and react-dom


-- now we no longler need cdn


-- get error sumit-bera@sumit-bera-Latitude-3430:~/Personal/learnings/reactjs$ npx parcel index.html 
🚨 Build failed.

@parcel/transformer-js: Browser scripts cannot have imports or exports.

  /home/sumit-bera/Personal/learnings/reactjs/app.js:1:1
  > 1 | import React from "react"; // coming from nodemodule
  >   | ^^^^^^^^^^^^^^^^^^^^^^^^^^
    2 | 
    3 | // its core functionality of react
  
  /home/sumit-bera/Personal/learnings/reactjs/index.html:23:1
    22 | 
  > 23 |   <script>
  >    | ^ The environment was originally created here
    24 | // injected from js
    25 |    const heading2= document.createElement("h2");

  💡 Add the type="module" attribute to the <script> tag.
  📝 Learn more



<script src="./app.js"></script>
 it traete a s normal js script and it cant import , we we havetto tell it normlabrowser script it module

 <script type="module" src="./app.js"></script>


 # parcel 
 -- create a dev build 
 -- local server
 -- doing hml (hot module replacemnt!!) auto refresh page
 -- make devlopent experience smooth

 -- parcel use file watching algorithm (c++ written)

 -- bilds everytime less time -- because parcel use cache / faster build 
 .parcel-cache file

 -- image optimization
 -- minification 
 - bundling
 -- compressing 
 -- parcel use consistent hashing
-- do code spliting
-- differential bundling (parcel take care app can run in older browser!!)
-- give dignostics good error suggestion 

 -- parcel give feature to run app in https ssl!

 -- tree shaking algorithm

 (as senior dev system design what makes react app faster)

 -- it ceate diff dev & prod build
 <!-- npx parcel build index.html -->

 after prod build it put in dist folder

 many people thing react is fast but appriciate parcel for help

 -- browserlist !!
 -- amazing powerful tool


thats how we ignite our app -- like create react app
 this give confidence 