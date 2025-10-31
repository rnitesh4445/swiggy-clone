import {configureStore} from '@reduxjs/toolkit';
import Cart_Reducer from './Cart_Slice';
const AppStore=configureStore({
    reducer:{
        cart:Cart_Reducer
    }
});
export default AppStore;