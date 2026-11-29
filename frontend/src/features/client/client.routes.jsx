import ClientLayout from "./clientLayout/pages/ClientLayout";
import Login from "./auth/pages/login";
import Register from "./auth/pages/Register.jsx";
import { Children } from "react";
import Homepage from "./home/pages/Homepage.jsx";

export const clientRoutes = [
    {
        path:"/login",
        element:<Login />
    },
    {
        path:"/register",
        element:<Register />
    },

    {
        path:"/",
        element:<ClientLayout />,
        children:[
            {
                index:true,
                element:<Homepage />
            }
        ]
    }
]