import { getItemFromSessionStore } from "@/core/storage/storage";
import type { UserLoginModel } from "@/modules/auth/models";
import { useMemo, useState } from "react";
import { AppContext } from "./app-context";

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {

    const user = getItemFromSessionStore('X-AUHT-USER', null);
    const [userData, dispatchUser] = useState(user as UserLoginModel || null);
    
    const value = useMemo(
        () => ({
            userData,
            dispatchUser,
        }),
        [userData]
    );

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
}