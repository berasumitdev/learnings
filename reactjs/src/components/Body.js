import { resObjData } from "../data";
import { RestaurantCard, withVegLabelHOC } from "./RestaurantCard";

// some react team write this code as named export
import { useContext, useEffect, useState } from "react";
import Shimmer from "./Shimmer";

import { Link } from "react-router-dom";
import UserContext from "../utils/UserContext";

// let resList=resObjData.data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants;

// console.log("array of restaurant",resList)

export const Body = () => {
  const arr = useState(5);
  console.log("useState fn response", arr);
  // array de-structure
  const [val, setVal] = arr;
  console.log(val);

  // pass in array the default value
  // const [filterResList,setFilterResList]=useState(resList)

  // initialize with empty array -- store api repsonse
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);

  // for shimmer ui
  const [loading, setLoading] = useState(true);

  // searching functionality

  const [searchText, setSearchText] = useState("");



  // console.log(filterResList)

  useEffect(() => {
    console.log("call back fn called");

    fetchData();
  }, []);

  const fetchData = async () => {
    // fetch api given by js engine
    const data = await fetch("https://namastedev.com/api/v1/listRestaurants"); // fetch will give promise

    // convert to readble stream
    const d_json = await data.json();

    // console.log("api_data", d_json);

    // set array of restaurents
    let resList =
      d_json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants;

    setListOfRestaurants(resList);
    setFilteredRestaurants(resList);

    setLoading(false);
  };

  console.log("body render called ");

  // conditional rendering
  // if (filterResList.length===0) return <h2>loading...</h2>
  // if (filterResList.length === 0) return <Shimmer/>;

  // CREATE ENHANCED HIGHER ORDER COMPONENT RESTAURENT CARD

  const RestaurantCardVeg = withVegLabelHOC(RestaurantCard);

  // console.log("veg card component->", RestaurantCardVeg);



  // get function to update the context value

  const {loggedInUser,setUserName}=useContext(UserContext)

  if (loading) {
    return <Shimmer />;
  }

  return (
    <div className="body-container">
      {/* now make the search functionality */}
      <div className="search-container">
        {/* get the value */}
        <input
          type="text"
          placeholder="Search restaurants..."
          value={searchText}
          onChange={(e) => {
            // console.log(e);

            // console.log("text", searchText);

            setSearchText(e.target.value);
          }}
        />

        <button
          onClick={() => {
            // filter the restaurent and update the ui
            // filter the filterResList

            const filteredData = listOfRestaurants.filter((res) =>
              res.info.name.toLowerCase().includes(searchText.toLowerCase()),
            );

            setFilteredRestaurants(filteredData);
          }}
        >
          Search
        </button>
      </div>

      {/* psss attribute onClick which will take a call abck function */}
      <button
        onClick={(e) => {
          console.log(e);

          // filter the resList on filter button click and update the variable
          // resList = resList.filter((data) => data.info.avgRating > 4.5);

          // console.log("after filter", resList); // data upadted but ui layer not upadated

          const filteredData = listOfRestaurants.filter(
            (res) => res.info.avgRating > 4.5,
          );

          setFilteredRestaurants(filteredData);
        }}
      >
        Top rated restaurant
      </button>

      <button
        onClick={() => {
          // setFilteredRestaurants(listOfRestaurants);
          setSearchText("");
          setFilteredRestaurants(listOfRestaurants);
        }}
      >
        clear filter
      </button>

      <div className="border w-6/12">

        <input
          type="text"
          placeholder="updated value..."
          value={loggedInUser}
          onChange={(e) => {
setUserName(e.target.value)

          }}
        />
      </div>


      <div className="res-container">
        {/* now we do functional programming using map */}
        {/* i know array map function is usued to transform array but why we use map to shoe data to ui --> becuse it also transform data to ui */}

        {filteredRestaurants.length === 0 ? (
          <h2>No restaurants found</h2>
        ) : (
          filteredRestaurants.map((data) => (
            <Link key={data.info.id} to={`/restaurant/${data.info.id}`}>
              {/* <RestaurantCard resData={data} /> */}

              {/* HIGHER ORDER COMPONENT -> IF VEG CALL HOC OTHRWISE CALL NORMAL CARD  */}
              {data.info.veg ? (
                <RestaurantCardVeg resData={data} />
              ) : (
                <RestaurantCard resData={data} />
              )}
            </Link>
          ))
        )}

        {/* passing props to a component */}
        {/* <RestaurantCard resData={oneResDataObj}/> */}
        {/* <RestaurantCard /> */}
        {/* <RestaurantCard /> */}
        {/* <RestaurantCard /> */}
      </div>
    </div>
  );
};
