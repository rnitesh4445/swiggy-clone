import React from 'react'
import { Image_url} from './Util/Constant.js';
import { useContext } from 'react';
import { UserContext } from './ContextAPI/UserContext.jsx';
function RestaurantCard({...restaurant}) {
   const {setRestaurantSelected}=useContext(UserContext);
  const {
    name,
    cuisines,
    avgRating,
    costForTwoString,
    sla,
    cloudinaryImageId,
  } = restaurant.restaurant.info;
  const handleClick=()=>{
      setRestaurantSelected(restaurant.restaurant.info);
  }
  return (
    <div  onClick={handleClick}
      className="shadow-lg overflow-hidden bg-white
                 transform transition-all duration-300
                 hover:scale-105 hover:shadow-2xl rounded-lg cursor-pointer hover:border hover:border-r-zinc-500"
    >
      <div className="h-40 w-full overflow-hidden">
        <img src={`${Image_url}${cloudinaryImageId}`} alt="" />
      </div>
      <div className="p-4 ">
        <h2 className="font-bold text-lg h-12">{name}</h2>
        <p className="text-sm text-gray-600 h-12">{cuisines.join(", ")}</p>
        <div className="flex justify-between mt-2">
          <span className="bg-green-500 text-white px-2 py-1 rounded text-sm">
            {avgRating} ★
          </span>
          <span className="text-sm text-gray-600">{costForTwoString}</span>
          <span className="text-sm text-gray-600">{sla.deliveryTime} mins</span>
        </div>
      </div>
    </div>
  );
}

export default RestaurantCard