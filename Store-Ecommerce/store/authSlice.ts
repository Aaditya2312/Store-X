import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { loginAPI, registerAPI } from "../services/api";


interface Address {
    address: string;
    pincode?: string;
}
/* ---------- USER TYPE ---------- */
interface User {
    _id: string;
    name: string;
    email: string;
    phone?: string;
    address?: Address[];
}

/* ---------- AUTH STATE TYPE ---------- */

interface AuthState {
    user: User | null;
    token: string | null;
    loading: boolean;
    error: string | null;
}

/* ---------- INITIAL STATE ---------- */

const initialState: AuthState = {
    user: null,
    token: null,
    loading: false,
    error: null,
};

/* ---------- REGISTER ---------- */

export const registerUser = createAsyncThunk(
    "auth/register",
    async (userData: any, thunkAPI) => {
        try {
            const data = await registerAPI(userData);

            await AsyncStorage.setItem("token", data.token);

            return data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response.data.message);
        }
    }
);

/* ---------- LOGIN ---------- */

export const loginUser = createAsyncThunk(
    "auth/login",
    async (credentials: any, thunkAPI) => {
        try {
            const data = await loginAPI(credentials);

            console.log("Login API Response:", data);

            await AsyncStorage.setItem("token", data.token);

            console.log("Token saved in AsyncStorage:", data.token);

            return data;
        } catch (error: any) {
            console.log("Login Error:", error);
            return thunkAPI.rejectWithValue(error.response.data.message);
        }
    }
);

/* ---------- SLICE ---------- */

const authSlice = createSlice({
    name: "auth",
    initialState,

    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            AsyncStorage.removeItem("token");
        },
    },

    extraReducers: (builder) => {
        builder

            /* REGISTER */

            .addCase(registerUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.token = action.payload.token;
            })
            .addCase(registerUser.rejected, (state, action: any) => {
                state.loading = false;
                state.error = action.payload;
            })

            /* LOGIN */

            .addCase(loginUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.token = action.payload.token;
                console.log("USER FULL:", JSON.stringify(action.payload.user, null, 2));
            })
            .addCase(loginUser.rejected, (state, action: any) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;