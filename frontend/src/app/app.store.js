import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/warehouse/auth/state/auth.slice.js"
import authClientReducer from "../features/client/auth/state/authClient.slice.js"
import homeSliceReducer  from "../features/client/home/state/homeClient.slice.js";
import productSliceReducer  from "../features/client/product/state/product.slice.js";
import clientCategoryProduct from "../features/client/product/state/category.slice.js"

export const store = configureStore({

    reducer:{
        authWarehouse:authReducer,
        authClient:authClientReducer,
        homeProduct:homeSliceReducer,
        product:productSliceReducer,
        clientCategory:clientCategoryProduct
    }

})