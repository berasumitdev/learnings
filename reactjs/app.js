import React from "react"; // coming from nodemodule
import ReactDOM from "react-dom/client" //. eatlier get like  but now use client
// its core functionality of react
const headinh3 = React.createElement("h3", { id:"attribute" , xyz:"--demo attribute--"}, "--value--from react");



console.log(headinh3); // it will give object with props (children + attributes)  /// it just a normal object

// {
//     "type": "h3",
//     "key": null,
//     "ref": null,
//     "props": {
//         "id": "attribute",
//         "xyz": "--demo attribute--",
//         "children": "--value--from react"
//     },
//     "_owner": null
// }
// but to do dom operation, its dom library working
const root2 = ReactDOM.createRoot(document.getElementById("root"));


// render just convet to html elemnet and inject in dom

root2.render(headinh3);


// how we able to do nested dom structure?

{/* <div id="parent">
<div id="children">
  <h3> hi i am a child h3</h3>

</div>
</div> */}

const parent=React.createElement("div",{id:"parent"},React.createElement("div",{id:"children"},React.createElement("h3",{id:"h3-tag"},"hi i am a child h3")))

root2.render(parent)



// how we able to do sibling dom structure?

{
  /* <div id="parent">

  <h3> hi i am a child h3</h3>
  <h3> hi i am a child h3 sibling</h3>


</div> */
}

// we can do it by passing to react create element oblect children as array of children

const parent_sibling = React.createElement(
  "div",
  { id: "parent" },
  [
    React.createElement("h3",{id:"sibling_1"}," h3 sibling 1"),
    React.createElement("h3",{id:"sibling_2"}," h3 sibling 2")

  ]
);

console.log(parent_sibling)
// [
//   {
//     type: "h3",
//     key: null,
//     ref: null,
//     props: {
//       id: "sibling_1",
//       children: " h3 sibling 1",
//     },
//     _owner: null,
//   },
//   {
//     type: "h3",
//     key: null,
//     ref: null,
//     props: {
//       id: "sibling_2",
//       children: " h3 sibling 2",
//     },
//     _owner: null,
//   },
// ];


root2.render(parent_sibling)  // existing code replased in root



// but in complex structre its very hard to write complex html

//  so thats why we use jsx 
// many people thought recat is written in only jsx !!no my dear friend

// very important poient !
// we can implement root sny specific place of entire code base ! thats why it is library not framework


// ep 2 

// above code is not production ready wh have to bundle it 