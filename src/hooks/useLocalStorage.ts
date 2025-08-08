import StorageKey from 'enums/Storage';
import { useState } from 'react';

function useLocalStorage<T>(key: StorageKey, initialValue: T): [T, (value: T) => void] {
    // Get stored value from localStorage (or use initial value)
    const readValue = (): T => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? (JSON.parse(item) as T) : initialValue;
        } catch (error) {
            console.error(`Error reading localStorage key "${key}":`, error);
            return initialValue;
        }
    };

    // State to store the value
    const [storedValue, setStoredValue] = useState<T>(readValue);

    // Function to update the localStorage value and state
    const setValue = (value: T) => {
        try {
            setStoredValue(value);
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(`Error setting localStorage key "${key}":`, error);
        }
    };

    return [storedValue, setValue];
}

export default useLocalStorage;
