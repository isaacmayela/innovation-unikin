import { useAppContext } from "@/core/providers/app/app-context";
import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";

type RoleGuardProps = {
    allowedUserTypes?: string[];
    redirectTo?: string;
    children?: ReactNode;
};

export default function UserTypeGuardHoc({ allowedUserTypes = [], redirectTo = "/workspace-switcher", children }: RoleGuardProps) {
    const {userData} = useAppContext();
    const location = useLocation();

    if (!allowedUserTypes || allowedUserTypes.length === 0) {
        return children;
    }

    const hasType = !!userData && allowedUserTypes.includes(userData.user_type);
    if (!hasType) {
        return <Navigate to={redirectTo} state={{ from: location }} replace />;
    }

    return children;
}