import { walletsChildCurrenciesFetch } from 'modules';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

const useFetchChildCurrency = (currency: string) => {
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(walletsChildCurrenciesFetch({ currency }));
	}, [dispatch, currency]);
};

export default useFetchChildCurrency;
