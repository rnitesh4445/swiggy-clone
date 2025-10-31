import { createContext } from "react";
import React from "react";
import { useEffect,useState } from "react";
import Restaurant_Menu from "../Restaurant_Menu";
import RestaurantCard from "../RestaurantCard";
import axios from "axios";
export const UserContext = createContext(null);
export const USerContextProvider=({children})=>{
    const [restaurantData,setRestaurantData]=useState([]);
    const [filteredData,setFilteredData]=useState([]);
    const [menuData,setMenuData]=useState([]);
    const [restaurantSelected,setRestaurantSelected]=useState(null);
    
    function fetchurl(){
         axios
           .get(
             "https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.38430&lng=78.45830&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
           )
           .then((res) => {
             setFilteredData(
               res?.data?.data?.cards?.find(
                 (card) => card?.card?.card?.id == "restaurant_grid_listing_v2"
               )?.card?.card?.gridElements?.infoWithStyle?.restaurants
             );
             setRestaurantData(
               res?.data?.data?.cards?.find(
                 (card) => card?.card?.card?.id == "restaurant_grid_listing_v2"
               )?.card?.card?.gridElements?.infoWithStyle?.restaurants
             );
           });
          
        }
     function fetchMenu(id){
               axios
                 .get(
                   `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=17.38430&lng=78.45830&restaurantId=${id}&submitAction=ENTER`
                 )
                 .then((res) => {
                  
                      const regularCards =
      res?.data?.data?.cards
        ?.find((card) => card?.groupedCard)
        ?.groupedCard?.cardGroupMap?.REGULAR?.cards;

    
    const itemCategories = regularCards?.filter(
      (i) =>
        i?.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    );
    setMenuData(itemCategories);

    console.log( itemCategories);

           }
          )}
    useEffect(()=>{
        fetchurl();
        
    },[])
    return(
        <UserContext.Provider value={{restaurantData,fetchMenu,menuData,restaurantSelected,setRestaurantSelected,filteredData,setFilteredData}}>
            {children}
        </UserContext.Provider>
    )
}
   