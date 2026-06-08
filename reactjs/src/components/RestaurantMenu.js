import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RestaurantMenuCard from "./RestaurantMenuCard";
import useRestaurantMenu from "../utils/useRestaurantMenu";

export default function RestaurantMenu() {
  const res = useParams();

  console.log("paras res:", res);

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
  const resMenu=useRestaurantMenu();

  if (!resMenu) return <h1>Loading...</h1>;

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
    <div className="restaurant-menu">
      <h1 className="restaurant-title">
        {resMenu?.cards?.[2]?.card?.card?.info?.name}
      </h1>

      {categories.map((category) => (
        <div key={category.card.card.title}>
          <h2 className="category-title">{category.card.card.title}</h2>

          {category.card.card.itemCards.map((item) => (
            <RestaurantMenuCard
              key={item.card.info.id}
              menuItem={item.card.info}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
