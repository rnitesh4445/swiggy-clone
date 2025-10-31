import { createSlice } from "@reduxjs/toolkit";

const Cart_Slice = createSlice({
    name: "cart",
    initialState: {
        items: []
    },
    reducers: {
        addItemToCart: (state, action) => {
            state.items.push(action.payload);
        },
        removeItemFromCart: (state) => {
            state.items.shift();
        },
        clearCart: (state) => {
            state.items.length = 0;
        }
    }
});
export const { addItemToCart, removeItemFromCart, clearCart } = Cart_Slice.actions;
export default Cart_Slice.reducer;
