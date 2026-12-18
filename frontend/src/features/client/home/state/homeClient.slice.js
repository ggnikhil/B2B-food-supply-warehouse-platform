import { createSlice } from "@reduxjs/toolkit";


export const homeSlice = createSlice({
    name:"homeSlice",
    initialState:{
        productClient:[],
        error:null,
        loading:false
    },
    reducers:{
        setProductClient:(state,action)=>{
            state.productClient = action.payload
        },
        setError:(state,action)=>{
            state.error = action.payload
        },
        setLoading:(state,action)=>{
            state.loading = action.payload
        }
    }
})


export const {setError,setLoading,setProductClient} = homeSlice.actions
export default homeSlice.reducer

