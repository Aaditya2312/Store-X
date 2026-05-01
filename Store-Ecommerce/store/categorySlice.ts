import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchCategoriesAPI } from "../services/api";

export const fetchCategories = createAsyncThunk(
    "categories/fetchCategories",
    async () => {
        return await fetchCategoriesAPI();
    }
);

type CategoryState = {
    data: any[];
    loading: boolean;
    error: string | null;
};

const initialState: CategoryState = {
    data: [],
    loading: false,
    error: null,
};

const categorySlice = createSlice({
    name: "categories",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCategories.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload.categories || action.payload;
            })
            .addCase(fetchCategories.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message ?? "Something went wrong";
            });
    },
});

export default categorySlice.reducer;