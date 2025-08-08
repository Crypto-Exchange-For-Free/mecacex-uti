import { depositHistoryFetch } from 'modules';
import React from 'react';
import { useDispatch } from 'react-redux';

const useDepositHistoryFetch = (currency_id: string) => {
	const dispatch = useDispatch();
	React.useEffect(() => {
		dispatch(depositHistoryFetch({ currency: currency_id }));
	}, [currency_id]);
};

export default useDepositHistoryFetch;
