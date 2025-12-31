import { createApi } from "@reduxjs/toolkit/query/react";
import { authBaseQuerySlice } from "../base-queries";

export const apiAuth = createApi({
    reducerPath: 'authApi',
    baseQuery: authBaseQuerySlice,
    endpoints: () => ({}),
})