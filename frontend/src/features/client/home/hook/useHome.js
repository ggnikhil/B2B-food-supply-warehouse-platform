import { setLoading,setProductClient,setError } from "../state/homeClient.slice";
import { fetchAllProduct } from "../services/homeClient.api";
import { useDispatch } from 'react-redux';

export const useHome = () =>{
    const disptach = useDispatch()

    async function handleFetchAllProduct() {
        try{
            disptach(setLoading(true))

            const res = await fetchAllProduct()

            disptach(setProductClient(res.products))

            return res.products
        }catch(err){
            disptach(setError(err.message))
            console.log(err.message)
        }finally{
            disptach(setLoading(false))
        }
    }

    return {handleFetchAllProduct}
}