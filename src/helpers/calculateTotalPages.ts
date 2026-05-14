/**
 * Utility function to calculate total pages for pagination
 * @param {number} count - Total number of items.
 * @param {number} perPage - Number of items per page.
 * @returns {number} Total number of pages.
 */
export const calculateTotalPages = (count: number, perPage: number): number => {
  if (!count || !perPage || perPage <= 0) {
    return 0;
  }
  return Math.ceil(count / perPage);
};
