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


// HIGHER ORDER COMPONENT HANDSON PRACTICE

// veg lable hight order component

//   take RestaurentCard component => return enhanced   RestaurentCard component
export const withVegLabelHOC=(RestaurantCard)=>{


  // return a  new component / function which return some peace of jsx


  // new component props get in return fn/compoenet

  return (props)=>{

    console.log(props)

    return (
      <div className="relative">
        <span className="absolute top-2 left-2 z-10 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-md shadow-md">
          🟢 PURE VEG
        </span>

{/* destructure props */}

{/* resdata={data} */}
        <RestaurantCard {...props}/>
      </div>
    );
  }


}