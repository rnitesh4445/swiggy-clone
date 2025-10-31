import React from 'react'
import { Image_url } from './Util/Constant';
import { useDispatch } from 'react-redux';
import {addItemToCart } from './Util/Cart_Slice';

function Restaurant_item({item}) {
  const dispatch=useDispatch();
  const handleAdd=()=>{
    dispatch(addItemToCart(item.card.info))}
   const url =
     "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/";
  return (
    <div>
      <div className="border-b-2 border-gray-400 flex  justify-between py-5 ">
        <div className="w-9/12">
          <h2 className="text-lg text-gray-700 font-bold">
            {item.card.info.name}
          </h2>
          <h2 className="text-md text-gray-800 mb-2 font-bold">
            ₹ {item.card.info.price / 100 || item.card.info.defaultPrice / 100}
          </h2>
          <p className="text-gray-400">{item.card.info.description}</p>
        </div>
        <div className="w-3/12 relative">
          <img
            src={
              item?.card?.info?.imageId
                ? `${url}${item.card.info.imageId}`
                : `${url}${item.card.info.id}`
                
            }
            alt=""
            className="rounded-lg shadow-md"
          />
          <button className='bg-gray-200 text-green-400 px-8 border-gray-200 border-2 py-1.5 rounded-lg font-bold cursor-pointer absolute -bottom-4 left-12'
          onClick={handleAdd}
          >Add</button>
        </div>
      </div>
    </div>
  );
}

export default Restaurant_item