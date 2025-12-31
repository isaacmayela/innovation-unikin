import App from "@/App";
import { createBrowserRouter, Navigate, type RouteObject } from "react-router-dom";
import { ProtectedGuardHoc, UnProtectedGuardHoc } from "./guards/main-guards";
import MainLayout from "@/components/layouts/main/MainLayout";
import WorspaceSwitcher from "@/modules/workspace/page";
import { moduleRouteObjects } from "./guards/module-object";
import AuthLayout from "@/components/layouts/auth/AuthLayout";
import { authRoutes } from "@/modules/auth/routes";

const mainRoutes: RouteObject[] = [
    {
        element: <App />,
        children: [
            {
                path: "/modules",
                element: (
                    <ProtectedGuardHoc>
                        <MainLayout />
                    </ProtectedGuardHoc>
                ),
                children:[
                    {index: true, element: <Navigate to="workspace-switcher" replace />},
                    { path: "workspace-switcher", element: <WorspaceSwitcher /> },
                    ...moduleRouteObjects
                ]
            },
            {
                path: "/auth",
                element: (
                <UnProtectedGuardHoc>
                    <AuthLayout />
                </UnProtectedGuardHoc>
                ),
                children: [
                    ...authRoutes
                ]
            },          
        ]
    }
]

export const router = createBrowserRouter(mainRoutes)

export default mainRoutes