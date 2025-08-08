import { allChildCurrenciesFetch, selectAllChildCurrencies } from 'modules';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export const useAllChildCurrenciesFetch = () => {
	const allChildCurrencies = useSelector(selectAllChildCurrencies);
	const dispatch = useDispatch();

	useEffect(() => {
		if (!allChildCurrencies.length) dispatch(allChildCurrenciesFetch());
	}, []);
};
