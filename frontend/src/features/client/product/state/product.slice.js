import { createSlice } from "@reduxjs/toolkit";

export const productSlice = createSlice({
    name:"productSlice",
    initialState:{
        product:null,
        error:null,
        loading:false
    },
    reducers:{
        setProduct:(state,action)=>{
            state.product = action.payload
        },
        setError:(state,action)=>{
            state.error = action.payload
        },
        setLoading:(state,action)=>{
            state.loading = action.payload
        }, 
    }
})

export const {setError,setLoading,setProduct} = productSlice.actions
export default productSlice.reducer