import { useEffect,useState } from "react";

const useRestaurantMenu = (resId) => {
  // local state variable for hook
    const [resMenu,setResMenu]=useState(null);


  // fetch data
  useEffect(function cb() {
    fetchData();
  }, []);

  async function fetchData() {
    const data = await fetch(
      `https://namastedev.com/api/v1/listRestaurantMenu/${resId}`,
    );
    // readble stream
    const json = await data.json();
    setResMenu(json.data);
  }

  return resMenu;
};


export default useRestaurantMenu;