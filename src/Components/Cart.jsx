import React from "react";
import Restaurant_item from "./Restaurant_item";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { clearCart } from "./Util/Cart_Slice";

function Cart() {
  const cartItems = useSelector((store) => store.cart.items);
    const dispatch = useDispatch();
     const  handleClear = () => {
         dispatch(clearCart());
        };

  return (
    <div className="p-5 w-7/12 mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
        <button onClick={handleClear} className="bg-black cursor-pointer text-white rounded-md text-bold px-4 py-2 text-center">Clear</button>

      {cartItems.length === 0 ? (
        <h2 className="text-gray-500 text-lg">Your cart is empty 🛒</h2>
      ) : (
        cartItems.map((item, index) => (
          <Restaurant_item key={index} item={{ card: { info: item } }} />
        ))
      )}
    </div>
  );
}

export default Cart;
