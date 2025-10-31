import React from 'react'
import { useContext } from 'react';
import { UserContext } from './ContextAPI/UserContext';
import RestaurantCard from './RestaurantCard';
import Check_online_status from './Util/Check_online_status';
import { Link } from 'react-router-dom';
function Home() {
 
    const {filteredData}=useContext(UserContext);

    const isOnline=Check_online_status();
    if(!isOnline){
        return <h1 className='text-center text-3xl mt-20'>Oops you are offline!</h1>
    }
  return (
    <div 
    className='grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4 items-stretch'>
        {
        filteredData.map((restaurant)=>(
           <Link to={`/menu/${restaurant.info.id}`} key={restaurant.info.id}>
            <RestaurantCard key={restaurant.info.id} restaurant={restaurant}/>
            </Link>
        ))
        }
    </div>
  )
}

export default Home