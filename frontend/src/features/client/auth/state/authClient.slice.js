import { createSlice} from "@reduxjs/toolkit"

const authClientSlice = createSlice({

    name:"authClient",
    initialState:{
        user:null,
        loading:false,
        error:null
    },

    reducers:{
        setUser:(state,action)=> {
            state.user = action.payload
        },
        setLoading:(state,action)=>{
            state.loading = action.payload
        },
        setError:(state,action)=>{
            state.error = action.payload
        }
    }

})

export const {setError,setLoading,setUser} = authClientSlice.actions

export default authClientSlice.reducer