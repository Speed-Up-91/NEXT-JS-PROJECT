import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    items: [],
    totalPrice: 0
}
const cartSlice = createSlice({
    name:'cartSlice',
    initialState,
    reducers:{
        addItem: (state, action) => {
            state.totalPrice+=action.payload.attributes.price
            let exist = false
            state.items = state.items?.map(item => {
                if (item.id == action.payload.id) {
                    item.cartQuantity++
                    exist=true
                }
                return item
            })
            if(!exist){
                state.items.push({...action.payload,cartQuantity:1})
            }
        },
        removeItem:(state, action) => {
            state.items = state.items?.filter(item => {
                if(item.id == action.payload){
                    item.cartQuantity--
                    state.totalPrice -=item.attributes.price
                    if(item.cartQuantity == 0){
                        return false
                    }
                }
                return item
            })
        },
        clear:(state) => {
            state.items = []
            state.totalPrice = 0
        }
    }
})
export const {addItem,removeItem,clear} = cartSlice.actions
export default cartSlice.reducer