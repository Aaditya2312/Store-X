// import { configureStore } from "@reduxjs/toolkit";
// import cartReducer from "./cartSlice";

// export const store = configureStore({
//     reducer: {
//         cart: cartReducer,
//     },
// });

// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;

import { configureStore, combineReducers } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import categoryReducer from "./categorySlice";
import productReducer from "./productSlice";
import authReducer from "./authSlice";
import orderReducer from "./orderSlice";
import wishlistReducer from "./wishlistSlice";


import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    persistStore,
    persistReducer,
} from "redux-persist";

/* ---------- CONFIG ---------- */

const persistConfig = {
    key: "root",
    storage: AsyncStorage,
    whitelist: ["cart", "auth"],   // only cart will be saved
};

const rootReducer = combineReducers({
    cart: cartReducer,
    categories: categoryReducer,
    products: productReducer,
    auth: authReducer,
    order: orderReducer,
    wishlist: wishlistReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

/* ---------- STORE ---------- */

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;