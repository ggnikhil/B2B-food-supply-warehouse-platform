import { getClientProductById } from "../services/product.api";
import { useDispatch } from "react-redux";
import { setLoading,setProduct,setError } from "../state/product.slice";

export const useProduct = ()=>{

    const dispatch = useDispatch()

    async function handleGetClientProductById(data) {
        
        try{
            dispatch(setLoading(true))

            const res = await getClientProductById(data)

            dispatch(setProduct(res))

            return res

        }catch(err){
            dispatch(setError(err.message))
            console.log(err.message)
        }finally{
            dispatch(setLoading(false))
        }

    }

    return {handleGetClientProductById}

}