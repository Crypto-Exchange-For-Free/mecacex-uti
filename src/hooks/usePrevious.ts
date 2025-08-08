import * as React from 'react';
import _isEqual from 'lodash/isEqual';

export const usePrevious = <T>(value: T): T => {
	const ref = React.useRef<T>(value);
	React.useEffect(() => {
		if (!_isEqual(value, ref.current)) {
			ref.current = value;
		}
	});

	return ref.current;
};
