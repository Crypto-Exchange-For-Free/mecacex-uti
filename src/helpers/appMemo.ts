import { isEqual } from 'lodash';
import { memo, ComponentType } from 'react';

type Params<T> = Parameters<typeof memo>;

const appMemo = <T extends ComponentType<any>>(...params: Params<T>) => {
    const [Component, equalFn] = params;
    const compareFn = equalFn || isEqual; // Use lodash's isEqual as default
    return memo(Component, compareFn);
};

export default appMemo;
