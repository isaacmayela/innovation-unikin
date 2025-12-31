import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { apiAuth } from "./slices/auth";
import { apiSlice } from "./slices/main";
import { useDispatch } from "react-redux";

const rootRducer = combineReducers({
    [apiAuth.reducerPath]: apiAuth.reducer,
    [apiSlice.reducerPath]: apiSlice.reducer
});

const store = configureStore({
    reducer: rootRducer,
    middleware: (getDefaultMidlleware) =>
        getDefaultMidlleware().concat(apiSlice.middleware, apiAuth.middleware),
})

export type RootState = ReturnType<typeof rootRducer>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch =  useDispatch.withTypes<AppDispatch>();

export default store