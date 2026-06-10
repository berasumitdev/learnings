# EP-11 data is the new oil

important concept -> higher order component

it is a function which takes a componenet and return a componenet - at the end it normal js fn

why it take ?how?

it enhance existing component and return it

we will do hands on on promoted lebel on the restaurent card feture

take exiting card -> according to logic (higher order fn )-> return new promoted lebel restaurent card component

import {image_url} from "../utils/utils"

export const RestaurantCard = (props) => {

console.log(props)

// best practice destructure it alwas
const {resData}=props;

// destructure again
const {info}=resData;

// here props be like props = {
// resData: {
// info: {
// name: "Pizza Paradise"
// }
// }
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

// take RestaurentCard component => return enhanced RestaurentCard component
export const withVegLabelHOC=(RestaurantCard)=>{

// return a new component / function which return some peace of jsx

// new component props get in return fn/compoenet

return (props)=>{

    console.log(props)

    return (
      <div className="relative">
        <span className="absolute top-2 left-2 z-10 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-md shadow-md">
          🟢 PURE VEG
        </span>

{/_ destructure props _/}

{/_ resdata={data} _/}
<RestaurantCard {...props}/>
</div>
);
}

}

// CREATE ENHANCED HIGHER ORDER COMPONENT RESTAURENT CARD

const RestaurantCardVeg = withVegLabelHOC(RestaurantCard);

              {data.info.veg ? (
                <RestaurantCardVeg resData={data} />
              ) : (
                <RestaurantCard resData={data} />
              )



        this higher order function is a pure function why? it will not modfy existing card



--------------------------------------------------------
next concept

- controlled and uncontrolled componenet
- lifting the state up

important core thigs all related to data

up application important part ->manage its data 

ui is very static is no have logic  so data layer is 

recat has 2 layer datalayer ui layer 

ui layer is power by data layer very important

if you manage data layer then ui will be perfomnce fast

in this episode how we properly manage data layer


senioer engineer very goood at adta layer


next feture we build
![alt text](image-8.png)


we will make accordion menu based on categroy show hide menu

- accordian header
- accordian body