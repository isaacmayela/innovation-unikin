import { useAppContext } from "@/core/providers/app/app-context";
import type { PropsWithChildren } from "react";
import { Navigate } from "react-router-dom";

export const ProtectedGuardHoc = ({ children }: PropsWithChildren) =>{
    const { userData } = useAppContext();

    if (!userData) {
        return <Navigate to={"/auth/sign-in"}></Navigate>
    }
    return children;
}


export const UnProtectedGuardHoc = ({ children }: PropsWithChildren) =>{
    const { userData } = useAppContext();

    if (userData) {
        return <Navigate to={"/modules"} />
    }
    return children
}