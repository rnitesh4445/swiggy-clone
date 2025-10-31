import React from 'react'
import Restaurant_item from './Restaurant_item';


function Restaurant_category({category,isOpen,onToggle}) {
  const handleToggle=()=>{
    onToggle();
  } 
  return (
    <div>
      <div className="w-6/12 mx-auto p-4 border-b-2 border-gray-300 my-8 bg-gray-50">
        <div
          className="flex justify-between cursor-pointer"
          onClick={handleToggle}
        >
          <h2 className="text-lg font-bold">
            {category.card.card.title} ({category.card.card.itemCards.length})
          </h2>
          <p>⬇️</p>
        </div>
        {isOpen &&
          category.card.card.itemCards.map((item) => (
            <Restaurant_item key={item.card.info.id} item={item} />
          ))}
      </div>
    </div>
  );
}

export default Restaurant_category