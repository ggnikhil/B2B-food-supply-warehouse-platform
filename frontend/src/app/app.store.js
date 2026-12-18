import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/warehouse/auth/state/auth.slice.js"
import authClientSlice from "../features/client/auth/state/authClient.slice.js"
import  homeSlice  from "../features/client/home/state/homeClient.slice.js";

export const store = configureStore({

    reducer:{
        authWarehouse:authReducer,
        authClient:authClientSlice,
        homeProduct:homeSlice,
    }

})