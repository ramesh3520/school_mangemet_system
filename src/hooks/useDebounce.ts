'use client';
import { useEffect, useState } from 'react';

/**
 * A custom hook that debounces a value.
 *
 * @param value - The value to debounce
 * @param delay - The debounce delay in milliseconds
 * @returns The debounced value
 */
export default function useDebounce<T>(value: T, delay: number): T {
  // State to hold the debounced value
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Set a timeout to update the debounced value after the delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup the timeout on value change or delay change
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // Re-run the effect when value or delay changes

  return debouncedValue;
}
