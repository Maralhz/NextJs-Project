import { useState, useCallback } from "react";
import { AxiosError, Method } from "axios";
import { ApiRequest } from "@/utils/apiRequest";


interface UseDataGetterOptions {
  url: string;
  method?: Method;
  data?: unknown;
  params?: Record<string, string | number | boolean>;
  headers?: Record<string, string>;
  token?: string;
}

interface FetchResult<T> {
  data: T | null;
  error: string | null;
}

interface UseDataGetterReturn<T = unknown> {
  data: T | null;
  loading: boolean;
  error: string | null;
  fetch: (options?: Partial<UseDataGetterOptions>) => Promise<FetchResult<T>>;
}

export const useDataGetter = <T = unknown>(
  defaultOptions: UseDataGetterOptions
): UseDataGetterReturn<T> => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(
    async (options?: Partial<UseDataGetterOptions>): Promise<FetchResult<T>> => {
      setLoading(true);
      setError(null);

      const { url, method = "GET", data: body, params, headers = {}, token } = {
        ...defaultOptions,
        ...options,
        headers: { ...defaultOptions.headers, ...options?.headers },
      };

      try {
        const response = await ApiRequest({
          url,
          method,
          data: body,
          params,
          headers: token
            ? { ...headers, Authorization: `Bearer ${token}` }
            : headers,
        });

        setData(response as T);
        return { data: response as T, error: null };
      } catch (err: unknown) {
        let backendMessage = "خطای نامشخصی رخ داده است";
        if (err instanceof AxiosError) {
          backendMessage = err.response?.data?.message || backendMessage;
        }
        setError(backendMessage);
        return { data: null, error: backendMessage };
      } finally {
        setLoading(false);
      }
    },
    [defaultOptions]
  );

  return { data, loading, error, fetch };
};
 