import { useState } from "react";

export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);

      if (!stored || stored === "undefined") {
        return initialValue;
      }

      return JSON.parse(stored);
    } catch (error) {
      console.warn("Invalid localStorage value, resetting...");
      return initialValue;
    }
  });

  const setStoredValue = (newValue) => {
    try {
      setValue(newValue);
      localStorage.setItem(key, JSON.stringify(newValue));
    } catch (error) {
      console.error("Error saving to localStorage", error);
    }
  };

  return [value, setStoredValue];
}