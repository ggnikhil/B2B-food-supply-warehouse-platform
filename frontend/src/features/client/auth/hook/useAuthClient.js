import { useDispatch } from "react-redux"
import { setUser, setError, setLoading } from "../state/authClient.slice"
import { registerClient, loginClient } from "../service/authClient.api"

export const useAuthClient = () => {

    const dispatch = useDispatch()

    async function handleRegister(data) {

        try {
            dispatch(setLoading(true))

            const response = await registerClient(data)

            dispatch(setUser(response.data))

            return response.data
        } catch (err) {
            dispatch(setError(err.message))
            console.error("Register Error:", err);
        } finally {
            dispatch(setLoading(false))
        }
    }

    async function handleLogin(data) {

        try {
            dispatch(setLoading(true))

            const response = await loginClient(data)

            dispatch(setUser(response.customer))
            return response.data

        } catch (err) {
            dispatch(setError(err))
            console.error("login error :", err)
        } finally {
            dispatch(setLoading(false))
        }
    }

    return { handleRegister, handleLogin }
}