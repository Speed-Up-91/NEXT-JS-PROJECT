import { configureStore } from "@reduxjs/toolkit";
import cartSlice from './Slice/cart'
const store = configureStore({
    reducer:{
        cart:cartSlice
    }
})
export default store