import { createSlice } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface WishlistItem {
    _id: string;
    name: string;
    price: number;
    image: string;
}

interface WishlistState {
    items: WishlistItem[];
}

const initialState: WishlistState = {
    items: [],
};

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState,
    reducers: {
        toggleWishlist: (state, action) => {
            const item = action.payload;

            const exists = state.items.find((i) => i._id === item._id);

            if (exists) {
                state.items = state.items.filter((i) => i._id !== item._id);
            } else {
                state.items.push(item);
            }
        },
    },

});

export const { toggleWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;