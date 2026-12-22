import { setCategoryProduct,setError,setLoading } from "../state/category.slice";
import { getClientcategoryProduct } from "../services/product.api";
import { useDispatch } from 'react-redux';

export const useCategory = () =>{

    const dispatch = useDispatch()

    async function handleGetClientcategoryProduct(data) {
        
        try{
            dispatch(setLoading(true))
            const res = await getClientcategoryProduct(data)

            dispatch(setCategoryProduct(res))

            return res
        }catch(err){
            dispatch(setError(err.message))
        }finally{
            dispatch(setLoading(false))
        }
    }

    return {handleGetClientcategoryProduct}
}