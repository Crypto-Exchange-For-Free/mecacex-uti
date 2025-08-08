import { useEffect, useRef } from 'react';
import isEqual from 'lodash/isEqual';

// Type for the effect callback
type EffectCallback = () => void | (() => void | undefined);

// Custom hook implementation
const useDeepEffect = (callback: EffectCallback, dependencies: any[]) => {
	const currentDependenciesRef = useRef<any[]>([]);

	if (!isEqual(currentDependenciesRef.current, dependencies)) {
		currentDependenciesRef.current = dependencies;
	}

	useEffect(callback, [currentDependenciesRef.current]);
};

export default useDeepEffect;
