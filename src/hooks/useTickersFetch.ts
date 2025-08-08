import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { marketsTickersFetch, selectShouldFetchMarketsTickers } from '../modules/public/markets';
import { isEqual } from 'lodash';

export const useMarketsTickersFetch = () => {
    const shouldDispatch = useSelector(selectShouldFetchMarketsTickers, isEqual);
    const dispatch = useDispatch();

    React.useEffect(() => {
        if (shouldDispatch) {
            dispatch(marketsTickersFetch());
        }
    }, [dispatch, shouldDispatch]);
};
