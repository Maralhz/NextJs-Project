import { useState, useCallback } from "react";
import { AxiosError, Method } from "axios";
import { ApiRequest } from "@/utils/apiRequest";


interface UseDataGetterOptions<TParams = unknown> {
  url: string | ((params: TParams) => string);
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

interface UseDataGetterReturn<T = unknown, TParams = unknown> {
  data: T | null;
  loading: boolean;
  error: string | null;
  fetch: (options?: Partial<UseDataGetterOptions<TParams>> & { urlParams?: TParams }) => Promise<FetchResult<T>>;
}

export const useDataGetter = <T = unknown, TParams = unknown>(
  defaultOptions: UseDataGetterOptions<TParams>
): UseDataGetterReturn<T, TParams> => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(
    async (options?: Partial<UseDataGetterOptions<TParams>> & { urlParams?: TParams }): Promise<FetchResult<T>> => {
      setLoading(true);
      setError(null);

      const merged = {
        ...defaultOptions,
        ...options,
        headers: { ...defaultOptions.headers, ...options?.headers },
      };

      // 👇 handle dynamic or static URL
      const url =
        typeof merged.url === "function"
          ? merged.url(options?.urlParams as TParams)
          : merged.url;

      try {
        const response = await ApiRequest({
          url,
          method: merged.method || "GET",
          data: merged.data,
          params: merged.params,
          headers: merged.token
            ? { ...merged.headers, Authorization: `Bearer ${merged.token}` }
            : merged.headers,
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
