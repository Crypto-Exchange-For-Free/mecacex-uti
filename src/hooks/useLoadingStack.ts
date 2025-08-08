import { useEffect, useState, useCallback } from 'react';

/**
 * useLoadingStack Hook
 *
 * This hook is used to manage the loading state for multiple asynchronous requests.
 * It helps in tracking whether a specific type of loading operation is currently in progress or not,
 * and ensures that the loading state is properly managed and cleaned up.
 *
 * @param {boolean} loading - Indicates whether the loading operation is in progress.
 * @param {string} type - A unique identifier for the type of loading operation (e.g., 'history', 'payment').
 * @returns {string[]} - An array of strings representing the current loading states.
 *
 * Features:
 * - State Management: Maintains a stack of loading states using the `loadingStack` state variable.
 * - Add to Stack: Adds a specific type to the loading stack when the loading operation starts.
 * - Remove from Stack: Removes the specific type from the loading stack when the loading operation ends, with a delay to allow for smooth transitions.
 * - Cleanup: Ensures that the timeout is cleared when the component unmounts or the dependencies change, preventing potential memory leaks.
 *
 * Usage Example:
 * const historyLoadingStack = useLoadingStack(historyLoading, 'history');
 * const paymentLoadingStack = useLoadingStack(paymentLoading, 'payment');
 * const loadingStack = [...historyLoadingStack, ...paymentLoadingStack];
 *
 */
const useLoadingStack = (loading: boolean, type: string) => {
    const [loadingStack, setLoadingStack] = useState<string[]>([]);

    const addToStack = useCallback(() => {
        setLoadingStack(prev => (prev.includes(type) ? prev : [...prev, type]));
    }, [type]);

    const removeFromStack = useCallback(() => {
        setLoadingStack(prev => prev.filter(item => item !== type));
    }, [type]);

    useEffect(() => {
        if (loading) {
            addToStack();
        } else {
            const timer = setTimeout(removeFromStack, 1000);
            return () => clearTimeout(timer);
        }
    }, [loading, addToStack, removeFromStack]);

    return loadingStack;
};

export default useLoadingStack;
