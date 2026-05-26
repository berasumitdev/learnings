import { resObjData } from "../data";
import { RestaurantCard } from "./RestaurantCard";


const oneResDataObj={
                      info: {
                        id: "123456",
                        name: "Pizza Paradise",
                        cloudinaryImageId:
                          "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/17/6def0f0f-9e6c-45c0-b5e6-05af750f27b5_795906.JPG",
                        locality: "MG Road",
                        areaName: "Central District",
                        costForTwo: "₹400 for two",
                        cuisines: ["Pizza", "Italian", "Fast Food"],
                        avgRating: 4.3,
                        avgRatingString: "4.3",
                        totalRatingsString: "10K+ ratings",
                        veg: false,
                        sla: {
                          deliveryTime: 30,
                          lastMileTravel: 3.5,
                          slaString: "30 mins",
                        },
                        aggregatedDiscountInfoV3: {
                          header: "50% OFF",
                          subHeader: "UPTO ₹100",
                        },
                      },
                    }

const resList=resObjData.data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants;

console.log("array of restaurant",resList)


export const Body = () => {
  return (
    <div className="body-container">
      <div className="search-container">
        <input type="text" placeholder="Search restaurants..." />

        <button>Search</button>
      </div>
      <div className="res-container">

{/* now we do functional programming using map */}
{/* i know array map function is usued to transform array but why we use map to shoe data to ui --> becuse it also transform data to ui */}


        {

        resList.map((data)=>{

            // console.log(data)

             return (<RestaurantCard resData={data} key={data.info.id}/>)

          })


        

        }

        {/* passing props to a component */}
        {/* <RestaurantCard resData={oneResDataObj}/> */}
        {/* <RestaurantCard /> */}
        {/* <RestaurantCard /> */}
        {/* <RestaurantCard /> */}
      </div>
    </div>
  );
};
