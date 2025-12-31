import { Navigate, type RouteObject } from "react-router-dom";
import SignIn from "./pages/SignIn";
import ForgotPassword from "./pages/ForgotPassword";

export const authRoutes: RouteObject[] = [
    {index: true, element: <Navigate to="sign-in" replace />},
    {
        path: "sign-in",
        element: <SignIn />
    },
    {
        path: "forgot-password",
        element: <ForgotPassword />
    },
]