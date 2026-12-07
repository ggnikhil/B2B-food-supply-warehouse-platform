import axios from "axios"

const authApiInstants = axios.create({
    baseURL:"http://localhost:3000/api/client/auth",
    withCredentials:true,
})


export async function registerClient(data) {
    const responce = await authApiInstants.post("/register",data)

    return responce
}

export async function loginClient(data) {
    const responce = await authApiInstants.post("/login",data)

    return responce
}