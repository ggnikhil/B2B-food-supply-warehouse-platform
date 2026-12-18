import axios from "axios"


const apiInstents = axios.create({
    withCredentials:true,
    baseURL:"http://localhost:3000/api"
})


export async function fetchAllProduct() {
    const responce = await apiInstents.get("/operation/product/FetchAllProduct")
    return responce.data
}