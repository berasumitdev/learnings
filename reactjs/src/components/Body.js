import { RestaurantCard } from "./RestaurantCard";


export const Body = () => {
  return (
    <div className="body-container">
      <div className="search-container">
        <input type="text" placeholder="Search restaurants..." />

        <button>Search</button>
      </div>
      <div className="res-container">
        <RestaurantCard />
        <RestaurantCard />
        <RestaurantCard />
        <RestaurantCard />
      </div>
    </div>
  );
};
