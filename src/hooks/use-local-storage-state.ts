"use client";

import { useState, useEffect, useCallback } from 'react';

export function useLocalStorageState<T>(key: string, defaultValue: T): [T, (value: T | ((val: T) => T)) => void] {
  const [state, setState] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return defaultValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return defaultValue;
    }
  });

  const setLocalStorageState = useCallback((newValue: T | ((val: T) => T)) => {
    setState(prevValue => {
      const valueToStore = newValue instanceof Function ? newValue(prevValue) : newValue;
      try {
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        }
      } catch (error) {
        console.warn(`Error setting localStorage key "${key}":`, error);
      }
      return valueToStore;
    });
  }, [key]);

  useEffect(() => {
    // This effect ensures that if the component was server-rendered,
    // it will re-read from localStorage on the client after mounting.
    if (typeof window !== 'undefined') {
      try {
        const item = window.localStorage.getItem(key);
        if (item) {
          setState(JSON.parse(item));
        }
      } catch (error) {
        console.warn(`Error reading localStorage key "${key}" in effect:`, error);
      }
    }
  }, [key]);

  return [state, setLocalStorageState];
}
