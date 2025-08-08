//
import _isArray from 'lodash/isArray';
import React from 'react';
import { useDispatch } from 'react-redux';

const useCustomDispatch = (dispatchAction: (...params: any) => void, dependencies?: any) => {
	const dispatch = useDispatch();

	let effectDepends: any[] = [];
	if (_isArray(dependencies)) {
		effectDepends = dependencies;
	} else {
		effectDepends = [dependencies];
	}
	React.useEffect(() => {
		dispatch(dispatchAction);
	}, effectDepends);
};

export default useCustomDispatch;
