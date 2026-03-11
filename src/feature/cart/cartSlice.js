import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: [],
    reducers: {
        addToCart: (state, action) => {
            // check if the item already exists in the cart
            const itemIndex = state.findIndex((item) => item.id === action.payload.id);
            if (itemIndex >= 0) {
                // if item already exists, increase the amount
                state[itemIndex].amount += 1;
            } else {
                // if item does not exist, add it to the cart with amount 1
                const newProduct = { ...action.payload, amount: 1 };
                console.log(newProduct);
                state.push(newProduct);
            }

        }, // The addToCart reducer function is responsible for adding items to the cart. It checks if the item already exists in the cart by finding its index. If the item exists, it increases the amount by 1. If the item does not exist, it creates a new product object with the item details and an initial amount of 1, and then pushes it to the cart state array.

    },
});

export const { addToCart } = cartSlice.actions;

export default cartSlice.reducer;

// Any changes in the cartSlice.js will be reflected on the state.cart
