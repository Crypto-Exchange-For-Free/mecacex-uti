import { isEqual } from 'lodash';
import React, { DependencyList } from 'react';

const useDeepCompareMemoize = (value: any) => {
    const ref = React.useRef();
    if (!isEqual(value, ref.current)) {
        ref.current = value;
    }
    return ref.current;
};

function useDeepMemo<T>(factory: () => T, deps: DependencyList | undefined) {
    return React.useMemo(factory, useDeepCompareMemoize(deps));
}

export default useDeepMemo;
