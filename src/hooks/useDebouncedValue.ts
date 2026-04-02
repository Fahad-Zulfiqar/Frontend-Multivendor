import { useEffect, useState } from "react";

export const useDebouncedValue = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {                          // mount
    const handler = setTimeout(() => {
      setDebouncedValue(value);             
    }, delay);

    return () => clearTimeout(handler);    // un-mount  
  }, [value, delay]);  // update

  return debouncedValue;
};
