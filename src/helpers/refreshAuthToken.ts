import { defaultHeaders } from "@config/api";
import { env } from "@config/env";
import { apiPaths } from "@constants/apiPaths";

export const refreshToken = async () => {
  const accessToken = localStorage.getItem('accessToken') || '';
  const refreshToken = localStorage.getItem('refreshToken') || '';
  const response = await fetch(
    `${env.VITE_BACKEND_BASE_URL}${apiPaths.auth.refresh}`,
    {
      method: 'GET',
      headers: {
        'x-access-token': accessToken,
        'x-refresh-token': refreshToken,
        ...defaultHeaders,
      },
    }
  );
  return await response.json();
};
