import { apiPaths } from '../../constants/apiPaths';
import { rootApiSlice } from './rootApiSlice';

const authService = rootApiSlice.injectEndpoints({
  endpoints: builder => ({
    login: builder.mutation({
      query: body => ({
        url: apiPaths.auth.login,
        method: 'POST',
        body,
      }),
    }),
    resetPassword: builder.mutation({
      query: body => ({
        url: apiPaths.auth.resetPassword,
        method: 'POST',
        body,
      }),
    }),
    // refreshToken: builder.mutation({
    //   queryFn: async (_arg, _api, _extraOptions, baseQuery) => {
    //     const accessToken = localStorage.getItem('accessToken') || '';
    //     const refreshToken = localStorage.getItem('refreshToken') || '';

    //     const result = await baseQuery({
    //       url: apiPaths.auth.refresh,
    //       method: 'GET',
    //       headers: {
    //         'x-access-token': accessToken,
    //         'x-refresh-token': refreshToken,
    //       },
    //     });

    //     return result;
    //   },
    // }),
  }),
});

export const { useLoginMutation, useResetPasswordMutation } = authService;
