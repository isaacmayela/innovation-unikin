import { Outlet, type RouteObject } from "react-router-dom";
import { moduleRoutes } from "../module-routes";
import UserTypeGuardHoc from "./module-guard";

export const moduleRouteObjects: RouteObject[] = moduleRoutes.map(module => ({
    path: module.pathPrefix,
    element: (
        <UserTypeGuardHoc allowedUserTypes={module.allowedUserTypes}>
            <module.Layout><Outlet /></module.Layout>
        </UserTypeGuardHoc>
    ),
    children: module.routes.map((route) => 
        route.index
        ? 
        {
            index: true,
            element: route.element,
        }
        : 
        {
            path: route.path!,
            element: route.element,
            children: route.children,
        }
    )
}))