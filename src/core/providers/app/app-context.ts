import type { AppContextModel } from "@/core/models/app.models";
import { createContext, useContext } from "react";


export const AppContext = createContext(
    {} as AppContextModel
);

export const useAppContext = () => useContext(AppContext);