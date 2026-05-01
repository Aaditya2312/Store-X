import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { cancelOrderAPI, createOrderAPI, fetchMyOrdersAPI } from "@/services/api";

/* -------- CREATE ORDER -------- */

export const createOrderThunk = createAsyncThunk(
    "order/create",
    async (orderData: any, thunkAPI) => {
        try {
            const data = await createOrderAPI(orderData);
            return data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const fetchMyOrdersThunk = createAsyncThunk(
    "order/fetchMyOrders",
    async (_, thunkAPI) => {
        try {
            const data = await fetchMyOrdersAPI();
            return data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const cancelOrderThunk = createAsyncThunk(
    "order/cancel",
    async (orderId: string, thunkAPI) => {
        try {
            const data = await cancelOrderAPI(orderId);
            return data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

interface OrderState {
    orders: any[];
    loading: boolean;
    error: string | null;
    success: boolean;
}

const initialState: OrderState = {
    orders: [],
    loading: false,
    error: null,
    success: false,
};



const orderSlice = createSlice({
    name: "order",
    initialState,
    reducers: {
        resetOrderState: (state) => {
            state.success = false;
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(createOrderThunk.pending, (state) => {
                state.loading = true;
            })
            .addCase(createOrderThunk.fulfilled, (state) => {
                state.loading = false;
                state.success = true;
            })
            .addCase(createOrderThunk.rejected, (state, action: any) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(fetchMyOrdersThunk.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchMyOrdersThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.orders = action.payload;
            })
            .addCase(fetchMyOrdersThunk.rejected, (state, action: any) => {
                state.loading = false;
                state.error = action.payload;
            })

    },
});

export const { resetOrderState } = orderSlice.actions;

export default orderSlice.reducer;