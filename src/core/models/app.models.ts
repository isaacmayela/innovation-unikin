import type { UserLoginModel } from "@/modules/auth/models";

export interface AppContextModel {
    userData: UserLoginModel | null;
    dispatchUser: (value: UserLoginModel) => void;
}

export const USER_TYPE = {
    ADMIN: "ADMIN",
    STUDENT: "STUDENT",
    PROFESSOR: "PROFESSOR",
    ASSISTANT: "ASSISTANT",
};

export const LAYOUT_PREFIXIES = {
    ADMIN: "admin",
    RECEPTION: "reception",
    PHYSICIAN: "physician",
    LABTECH: "laboratory",
    NURSE: "nurse",
    FINANCE: "finance",
    PHARMACY: "pharmacy"
};

export interface SitemapModel {
    name: string;
    description?: string;
    pathLink: string
    iconPath?: string;
    layoutPrefix?: string;
    allowedRoles?: string[];
    children?: SitemapModel[];
}

export interface CursorPaginateResponseModel<TData>{
    results: TData[];
    next: string;
    previous: string;
    count: number;
}

export type DeleteMutationModel = (args: {
    id: string;
}) => Promise<{id: string}>;