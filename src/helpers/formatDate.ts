import moment from 'moment';
/**
 * Format a date using Moment.js
 * @param {Date|string} date - The date to format.
 * @param {string} format - The format string (optional).
 * @returns {string} - The formatted date string.
 */
export const formatDate = (
  date: Date | string,
  format: string = 'LL'
): string => {
  return date ? moment(date).format(format) : ''; // Returns an empty string if no date is passed
};

export const tableFormatDate = (date: Date) => date.toLocaleDateString('en-CA');
