import axios from "axios";

const productApiInstance = axios.create({
    baseURL:"http://localhost:3000/api/client/product",
    withCredentials:true
}) 


export async function getClientProductById(data) {
    const res = await productApiInstance.get(`/productId/${data}`)
    return res.data.product

}

export async function getClientcategoryProduct(data) {
    const res = await productApiInstance.get(`/category/${data}`)
    return res.data
}