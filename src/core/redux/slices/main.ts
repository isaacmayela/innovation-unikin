import { createApi, type Api } from "@reduxjs/toolkit/query/react";
import { apiBaseQuerySlice } from "../base-queries";

export const apiSlice = createApi({
    reducerPath: 'sliceApi',
    baseQuery: apiBaseQuerySlice,
    tagTypes: [
        
    ],
    endpoints: () => ({}),
})

export type InferTagTypes<T> =
  T extends Api<infer _BaseQuery, infer _Definitions, infer _ReducerPath, infer _TagTypes extends string>
    ? [ _BaseQuery, _Definitions, _ReducerPath ] extends [ unknown, unknown, unknown ]
        ? _TagTypes
        : never
    : never;

export type ApiTag = InferTagTypes<typeof apiSlice>;