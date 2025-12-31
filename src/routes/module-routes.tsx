import type { RouteObject } from "react-router-dom";

export interface ModuleRoutesModel {
    pathPrefix: string;
    allowedUserTypes: string[];
    Layout: React.FC<{ children: React.ReactNode }>;
    routes : RouteObject[]
}

export const moduleRoutes: ModuleRoutesModel[] = [
    // adminRoutes,
    // antiPlagismRoutes,
    // digitaalEducationRoutes,
    // financeRoutes,

    // Add module routes here
];