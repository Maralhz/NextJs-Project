import axios, { Method } from "axios";

interface ApiRequestOptions {
  url: string; // API endpoint (without base URL)
  method?: Method; // Any HTTP method
  data?: unknown;  // Body payload for POST/PUT/PATCH
  params?: Record<string, string | number | boolean>; // Query parameters for GET, etc.
  headers?: Record<string, string>; // Optional custom headers
  withCredentials?: boolean;
}

export const apiRequest = async ({
  url,
  method = "GET",
  data,
  params,
  headers = {},
  withCredentials = true
}: ApiRequestOptions) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  try {
    const response = await axios({
      method,
      url: `${baseUrl}${url}`,
      data,
      params,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      withCredentials,
    });

    return response.data;
  } catch (error: unknown) {
    console.error("API Request Error:", error);
    throw error;
  }
};
