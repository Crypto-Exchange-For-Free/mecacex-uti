import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { marketsFetch, selectShouldFetchMarkets } from '../modules/public/markets';
import { isEqual } from 'lodash';

export const useMarketsFetch = () => {
    const shouldDispatch = useSelector(selectShouldFetchMarkets, isEqual);
    const dispatch = useDispatch();

    React.useEffect(() => {
        if (shouldDispatch) {
            dispatch(marketsFetch());
        }
    }, [dispatch, shouldDispatch]);
};
