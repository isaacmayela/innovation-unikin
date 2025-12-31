import { initialConfig } from "@/config";
import { fetchBaseQuery, type BaseQueryFn, type FetchArgs, type FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { getItemFromSessionStore } from "../storage/storage";

const baseUrl = initialConfig.API_BASE_URL;
const apiKey = initialConfig.API_KEY;

export const rawBaseQuery = fetchBaseQuery({
    baseUrl: baseUrl,
    credentials: 'include',
    prepareHeaders: (headers) => {
        const token = getItemFromSessionStore("X-AUTH-TOKEN", null);
        if (token) {
            headers.set('Authorization', `Bearer ${token}`);
        }

        if (apiKey) {
            headers.set('X-API-Key', apiKey);
        }

        return headers
    }
});

export const apiBaseQuerySlice: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args, api, extraOptions) => {
    if (typeof args === 'string') {
        args = { url: args };
    }
    const result = await rawBaseQuery(args, api, extraOptions);
    return result;
};

export const authBaseQuerySlice: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args, api, extraOptions) => {
    if (typeof args === 'string') {
        args = { url: args };
    }
    return rawBaseQuery(args, api, extraOptions);
};