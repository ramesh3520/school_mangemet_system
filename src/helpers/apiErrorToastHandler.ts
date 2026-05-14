import { toast } from 'react-toastify';
import { isApiErrorResponse } from './isApiErrorResponse';

export const apiErrorToastHandler = (error: unknown) => {
  if (isApiErrorResponse(error)) {
    toast.error(error?.data?.message ?? 'An unexpected error occurred');
  }
};
