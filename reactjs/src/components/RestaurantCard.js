import {image_url} from "../utils/utils"

export const RestaurantCard = (props) => {

  console.log(props)



  // best practice destructure it alwas 
  const {resData}=props;

// destructure again
  const {info}=resData;

//   here props be like props = {
//    resData: {
//       info: {
//          name: "Pizza Paradise"
//       }
//    }
// }
  return (
    <div className="restaurant-card">
      <img
        src={image_url}
        alt="food"
      />

      {/* inline style given as js object  */}
      <h3 style={{ color: "orange" }}>{info.name}</h3>

      {/* <p>Italian, Fast Food</p> */}

      <p>{info.cuisines.join(", ")}</p>
      <h4>⭐ {info.avgRating}</h4>

      <h4>
        📍 {info.locality}, {info.areaName}
      </h4>

      {/* Total Ratings */}
      <h4>{info.totalRatingsString}</h4>

      {/* Discount */}
      <h5>
        {info.aggregatedDiscountInfoV3.header}{" "}
        {info.aggregatedDiscountInfoV3.subHeader}
      </h5>

      {}
    </div>
  );
};