import moment from 'moment';
export const defaultHeaders: Record<string, string> = {
  'x-version': '1.0.0',
  'accept-language': 'en',
  'x-platform': 'web',
  'Content-Type': 'application/json',
  'x-os-type': 'windows',
  'x-time-zone': String(moment().utcOffset()),
};
