import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
    addToCartAPI,
    fetchCartAPI,
    removeFromCartAPI,
} from "@/services/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

/* ---------------- ADD TO CART ---------------- */

export const addToCartThunk = createAsyncThunk(
    "cart/add",
    async (
        { productId, qty }: { productId: string; qty: number },
        thunkAPI
    ) => {
        try {
            const data = await addToCartAPI(productId, qty);

            console.log("ADD TO CART RESPONSE:", data);

            return data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

/* ---------------- FETCH CART ---------------- */

export const fetchCartThunk = createAsyncThunk(
    "cart/fetch",
    async (_, thunkAPI) => {
        try {
            const data = await fetchCartAPI();

            console.log("FETCH CART RESPONSE:", data); // Debug response

            return data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

/* ---------------- REMOVE ITEM ---------------- */

export const removeFromCartThunk = createAsyncThunk(
    "cart/remove",
    async (productId: string, thunkAPI) => {
        try {
            const data = await removeFromCartAPI(productId);

            console.log("REMOVE CART RESPONSE:", data);

            return data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

/* ---------------- STATE ---------------- */

interface CartItem {
    _id: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
}

interface CartState {
    items: CartItem[];
    loading: boolean;
    error: string | null;
}

const initialState: CartState = {
    items: [],
    loading: false,
    error: null,
};

/* ---------------- SLICE ---------------- */

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        clearCart: (state) => {
            state.items = [];
            AsyncStorage.removeItem("cart");
        },
        updateQuantityLocal: (state, action) => {
            const { productId, qty } = action.payload;

            const existing = state.items.find((i) => i._id === productId);

            if (existing) {
                if (qty <= 0) {
                    state.items = state.items.filter(i => i._id !== productId);
                } else {
                    existing.quantity = qty;
                }
            } else {
                // 👇 THIS PART WAS MISSING
                if (qty > 0) {
                    state.items.push({
                        _id: productId,
                        name: action.payload.name,
                        price: action.payload.price,
                        image: action.payload.image,
                        quantity: qty,
                    });
                }
            }
            AsyncStorage.setItem("cart", JSON.stringify(state.items));
        },

        removeItemLocal: (state, action) => {
            const productId = action.payload;

            state.items = state.items.filter(
                (item) => item._id !== productId
            );
            AsyncStorage.setItem("cart", JSON.stringify(state.items));
        },
    },

    extraReducers: (builder) => {
        builder

            /* ADD TO CART */

            .addCase(addToCartThunk.pending, (state) => {
                state.loading = true;
            })

            .addCase(addToCartThunk.fulfilled, (state) => {
                state.loading = false;

                // we will refetch cart after adding
            })

            .addCase(addToCartThunk.rejected, (state, action: any) => {
                state.loading = false;
                state.error = action.payload;
            })

            /* FETCH CART */

            .addCase(fetchCartThunk.pending, (state) => {
                state.loading = true;
            })

            .addCase(fetchCartThunk.fulfilled, (state, action) => {
                state.loading = false;

                const products = action.payload?.products || [];

                const mappedItems = products.map((p: any) => ({
                    _id: p.productId?._id,
                    name: p.productId?.name,
                    price: p.productId?.price,
                    image: p.productId?.image,
                    quantity: p.qty,
                }));

                state.items = mappedItems;
                AsyncStorage.setItem("cart", JSON.stringify(mappedItems));
            })

            .addCase(fetchCartThunk.rejected, (state, action: any) => {
                state.loading = false;
                state.error = action.payload;
            })

            /* REMOVE ITEM */

            .addCase(removeFromCartThunk.fulfilled, (state, action) => {
                // const products = action.payload?.products || [];

                // const mappedItems = products.map((p: any) => ({
                //     _id: p.productId?._id,
                //     name: p.productId?.name,
                //     price: p.productId?.price,
                //     image: p.productId?.image,
                //     quantity: p.qty,
                // }));

                // state.items = mappedItems;
                // AsyncStorage.setItem("cart", JSON.stringify(mappedItems));
            });
    },
});

export default cartSlice.reducer;
export const { updateQuantityLocal, removeItemLocal, clearCart } = cartSlice.actions;