import { useState } from "react";
import ItemList from "./ItemList";

// Restaurent category accordion menu component

function RestaurantCategory({ data,
  
  showItem,

  // passing parent function
  setShowIndexFn
}) {


  // state varibel will control to show itellist show or hide
  // const [showItem,setShowItem]=useState(false);


  // LIFTING THE STATE UP
  const handleClick=()=>{
// setShowItem(!showItem);

setShowIndexFn();


  }


  return (
    <div className="bg-white rounded-xl shadow-sm mb-4 overflow-hidden">
      <div className="flex items-center justify-between px-6 py-5 cursor-pointer ">
        <span className="font-bold text-xl text-gray-800">
          {data.title} ({data.itemCards.length})
        </span>

        <span className="text-2xl text-gray-500" onClick={() => handleClick()}>
          ⌄
        </span>
      </div>
      {showItem && <ItemList items={data.itemCards} />}
    </div>
  );
}

export default RestaurantCategory;




