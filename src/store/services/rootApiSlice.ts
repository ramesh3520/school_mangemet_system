import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { Mutex } from "async-mutex";
import { env } from "../../config/env";
import { defaultHeaders } from "@config/api";
import { apiErrorToastHandler } from "@helpers/apiErrorToastHandler";
import { refreshToken } from "@helpers/refreshAuthToken";

const mutex = new Mutex();

const baseQuery = fetchBaseQuery({
  baseUrl: env.VITE_BACKEND_BASE_URL,
  prepareHeaders: async (headers) => {
    Object.entries(defaultHeaders).forEach(([key, value]) => {
      headers.set(key, value);
    });
    const token = localStorage.getItem("accessToken");
    if (token) {
      headers.set("x-access-token", token);
    }
    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  await mutex.waitForUnlock();
  let result = await baseQuery(args, api, extraOptions);
  if (result.error && result.error.status === 401) {
    if (!mutex.isLocked()) {
      const release = await mutex.acquire();
      try {
        const refreshResult = await refreshToken();
        if (refreshResult.success && refreshResult.data.accessToken) {
          localStorage.setItem("accessToken", refreshResult.data.accessToken);
          if (refreshResult.data.refreshToken) {
            localStorage.setItem(
              "refreshToken",
              refreshResult.data.refreshToken
            );
          }
          result = await baseQuery(args, api, extraOptions);
        } else {
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
        }
      } catch (error) {
        apiErrorToastHandler(error);
      } finally {
        release();
      }
    } else {
      await mutex.waitForUnlock();
      result = await baseQuery(args, api, extraOptions);
    }
  }
  if (
    result.error &&
    (result.error.status === 401 || result.error.status === 403)
  ) {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  }

  return result;
};

export const rootApiSlice = createApi({
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
  tagTypes: [],
});
