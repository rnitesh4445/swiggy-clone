import React from 'react'
import { useState } from 'react';
import { useSearch } from './Util/Search_hook';
import { UserContext } from './ContextAPI/UserContext';
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from 'react-redux';

function Header() {
      const [textSearch,setTextSearch]=useState("");
    const [open, setOpen] = useState(false);
     const {restaurantData,setFilteredData}=useContext(UserContext) 
      const result  = useSearch(textSearch,restaurantData);
    function handleSearch(){
     
      setFilteredData(result);
    }
    const cartItem=useSelector((store)=>store.cart.items);
    console.log(cartItem);

  return (
    <div className="sticky top-0 z-30">
      <nav className="bg-gray-500 text-white p-1 shadow-md flex justify-between text-lg fw-bold ">
        <div>
          <img
            src="data:image/png;base64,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"
            alt=""
            height="90"
            width="90"
            className="mix-blend-multiply"
          />
        </div>

        <div className="flex p-2">
          <input
            type="text"
            onChange={(e) => setTextSearch(e.target.value)}
            placeholder="Search..."
            className="w-full max-w-md  outline-none rounded-tl-md rounded-bl-md text-gray-700 placeholder-gray-500 px-2 bg-gray-100"
          />
          <button
            onClick={handleSearch}
            className="bg-blue-500 cursor-pointer text-white px-4 rounded-br-md rounded-tr-md hover:bg-blue-600 transition duration-300"
          >
            Search
          </button>
        </div>

        <div>
          <ul className=" hidden  md:flex gap-4 list-none p-4 gap-x-15 me-5 cursor-pointer ">
            <li>
              <Link to="/" onClick={() => setFilteredData(restaurantData)}>
                Home
              </Link>
            </li>
            <li>About</li>
            <li className="relative">
              <Link to="/cart">
              <FaShoppingCart className="text-3xl text-gray-100 hover:text-bold cursor-pointer" />
               <div className='bg-red-400 rounded-full absolute -top-4 left-4 h-6 w-6 flex justify-center items-center'>{cartItem.length}</div>
           </Link>
            </li>
          </ul>
        </div>
        <div className="md:hidden">
          <button
            id="menu-btn"
            className={` text-gray-700 focus:outline-none mt-2 text-3xl me-2`}
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>
        <div className={`${open ? "block" : "hidden"} md:hidden`}>
          <ul className=" gap-4 list-none p-4 gap-x-15 me-5 flex flex-col items-center  ">
            <li>Home</li>
            <li>About</li>
            <li>cart</li>
          </ul>
        </div>
      </nav>
    </div>
  );
}

export default Header