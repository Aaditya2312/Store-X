import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchProductsAPI } from "../services/api";

export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async () => {
        return await fetchProductsAPI();
    }
);

type ProductState = {
    data: any[];
    loading: boolean;
    error: string | null;
};

const initialState: ProductState = {
    data: [],
    loading: false,
    error: null,
};

const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload.products || action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message ?? "Something went wrong";
            });
    },
});

export default productSlice.reducer;