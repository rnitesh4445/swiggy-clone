import React, { useEffect,useState } from 'react'
import { useParams } from 'react-router-dom'
import { useContext } from 'react';
import Restaurant_item from './Restaurant_item';
import { UserContext } from './ContextAPI/UserContext';
import Restaurant_category from './Restaurant_category';
function Restaurant_Menu() {
  const { restaurantSelected } = useContext(UserContext);
  const [openIndex, setOpenIndex]=useState(null);
  
     const { id } = useParams();
        const {fetchMenu,menuData}=useContext(UserContext);
    useEffect(()=>{
          fetchMenu(id);
    },[id])
    const handleToggle=(index)=>{
      if(openIndex===index){
        setOpenIndex(null);
      }else{
        setOpenIndex(index);
      }
    }
  return (
    
    <div>
        <h1 className='text-3xl font-bold text-center my-8'>{restaurantSelected?.name}</h1>
        {
            menuData.map((category,index)=>(
            <Restaurant_category key={category.card.card.title} category={category}  isOpen={openIndex==index} onToggle={()=>handleToggle(index)} />
            ))
                

        }
    </div>
  )
}

export default Restaurant_Menu