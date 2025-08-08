import { API, RequestOptions } from 'api';
import { call, put } from 'redux-saga/effects';
import { memeMarketListData, memeMarketListError } from '../actions';
const createOptions = (csrfToken?: string): RequestOptions => {
    return { apiVersion: 'markettime' };
};

export function* fetchMemeMarketList() {
    try {
        const memeMarketListResponse = yield call(API.get(createOptions()), `/public/meme`);
		const memeMarketSet = new Set<string>( memeMarketListResponse.data.map(market => market.marketId))
        yield put(
            memeMarketListData({
                payload: { data: memeMarketSet },
                loading: false,
            }),
        );
    } catch (error) {
        yield put(memeMarketListError());
    }
}
