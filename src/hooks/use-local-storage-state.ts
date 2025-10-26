"use client";

import { useState, useEffect, useCallback } from 'react';

export function useLocalStorageState<T>(key: string, defaultValue: T): [T, (value: T | ((val: T) => T)) => void, boolean] {
  const [state, setState] = useState<T>(defaultValue);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        setState(JSON.parse(item));
      }
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
    }
    setIsLoading(false);
  }, [key]);

  const setLocalStorageState = useCallback((newValue: T | ((val: T) => T)) => {
    setState(prevValue => {
      const valueToStore = newValue instanceof Function ? newValue(prevValue) : newValue;
      try {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      } catch (error) {
        console.warn(`Error setting localStorage key "${key}":`, error);
      }
      return valueToStore;
    });
  }, [key]);

  return [state, setLocalStorageState, isLoading];
}
