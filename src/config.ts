export interface ConfigModel{
    API_BASE_URL: string;
    API_KEY: string;
}

export const initialConfig: ConfigModel = {
    API_BASE_URL: import.meta.env.VITE_APP_API_BASE_URL,
    API_KEY: import.meta.env.VITE_APP_API_KEY,
}