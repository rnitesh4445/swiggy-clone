import { useState } from "react";
  export function useSearch(searchText,filteredData)
{
    if(!searchText)
    {
        return filteredData;
    }
    const query=searchText.toLowerCase();
    const result=filteredData.filter((restaurant)=>{
   return restaurant?.info.name.toLowerCase().includes(query)
    }
    );

 
    return result;
}