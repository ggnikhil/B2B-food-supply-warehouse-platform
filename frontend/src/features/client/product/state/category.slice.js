import { createSlice } from "@reduxjs/toolkit";

const clientCategoryProduct = createSlice({
    name:"clientCategoryProduct",
    initialState:{
        categoryProduct:[],
        loading:false,
        error:null
    },
    reducers:{
        setCategoryProduct : (state,action)=>{
            state.categoryProduct = action.payload
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload;
        },
    }
})

export const {setCategoryProduct,setError,setLoading} = clientCategoryProduct.actions
export default clientCategoryProduct.reducer