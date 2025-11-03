import { useState, useCallback } from "react";
import { apiRequest } from "@/utils/apiRequest";
import { AxiosError, Method } from "axios";

interface UseDataGetterOptions {
    url: string;
    method?: Method;
    data?: unknown; // request body
    params?: Record<string, string | number | boolean>; // query params
    headers?: Record<string, string>; // additional headers
    token?: string; // auth token
}

interface UseDataGetterReturn<T = unknown> {
    data: T | null;
    loading: boolean;
    error: unknown;
    fetch: (options?: Partial<UseDataGetterOptions>) => Promise<T | null>;
}

export const useDataGetter = <T = unknown>(defaultOptions: UseDataGetterOptions): UseDataGetterReturn<T> => {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<unknown>(null);

    const fetch = useCallback(async (options?: Partial<UseDataGetterOptions>) => {
        setLoading(true);
        setError(null);
        const { url, method = "GET", data: body, params, headers = {}, token } = {
            ...defaultOptions,
            ...options,
            headers: { ...defaultOptions.headers, ...options?.headers },
        };

        try {
            const response = await apiRequest({
                url,
                method,
                data: body,
                params,
                headers: token ? { ...headers, Authorization: `Bearer ${token}` } : headers,
            });

            setData(response as T);
            return response as T;
        } catch (err: unknown) {
            if (err instanceof AxiosError) {
                const backendMessage =
                    err.response?.data?.message ||
                    "خطای نامشخصی رخ داده است";
                setError(backendMessage);
            }
            return null;
        } finally {
            setLoading(false);
        }
    }, [defaultOptions]);

    return { data, loading, error, fetch };
};
