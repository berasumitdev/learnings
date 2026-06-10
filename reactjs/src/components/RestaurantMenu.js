import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RestaurantMenuCard from "./ItemList";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";

export default function RestaurantMenu() {
  const res = useParams();
//  LIFTING THE STATE UP
  const [showItem,setShowItem]=useState(false);

      //  at a time only one cacordian will open 

      //   we tract index in  astate variable 


      const [showIndex,setShowIndex]=useState(null)



  // console.log("paras res:", res);

  // const [resMenu, setResMenu] = useState(null);

  // useEffect(function cb() {
  //   fetchResMenu();
  // }, []);

  // async function fetchResMenu() {
  //   const data = await fetch(
  //     `https://namastedev.com/api/v1/listRestaurantMenu/${res.resId}`,
  //   );

  //   // readble stream

  //   const json = await data.json();

  //   setResMenu(json.data);
  // }

  // USING CUSTOM HOOM
  const resMenu = useRestaurantMenu(res.resId);

  if (!resMenu) return <h1>Loading...</h1>;

  // filter categories card item
  const categories =
    resMenu?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(
      (card) =>
        card?.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
    );

  //   {
  //     "resId": "123456"
  // }

  // return <h1>Restaurant Id:{res.resId}</h1>;

  return (
    <div>
      <h1 className="restaurant-title">
        {resMenu?.cards?.[2]?.card?.card?.info?.name}
      </h1>

{/* PARENT CONTROL COMPONENT */}
      {/* NOW WE IMPLEMENT ACCORDIAN MENU  */}
      {categories.map((category,index) => (
        <RestaurantCategory
          key={category.card.card.title}
          data={category.card.card}
          showItem={index===showIndex ?true:false }
    setShowIndexFn={()=>setShowIndex(index)}
          // showItem={showItem}
        />
        // <div key={category.card.card.title}>
        //   <h2 className="font-bold">
        //     {category.card.card.title}

        //     {/* {categories.card.card.itemCards.length()} */}
        //   </h2>

        //   {category.card.card.itemCards.map((item) => (
        //     <RestaurantMenuCard
        //       key={item.card.info.id}
        //       menuItem={item.card.info}
        //     />
        //   ))}
        // </div>
      ))}
    </div>
  );
}
