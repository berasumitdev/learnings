export default function RestaurantMenuCard(props){


  // destructure props object
  const {menuItem}=props;
  
  
   return (
    <div className="menu-card">
      <h3>{menuItem.name}</h3>

      <p>{menuItem.description}</p>

      <h4>₹ {(menuItem.price || menuItem.defaultPrice) / 100}</h4>

      <p>{menuItem.category}</p>
    </div>
  );

}