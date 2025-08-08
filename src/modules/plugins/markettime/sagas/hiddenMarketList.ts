import { API, RequestOptions } from 'api';
import { call, put } from 'redux-saga/effects';
import {  hiddenMarketListData } from '../actions';
import { initialHiddenMarketList } from '../reducers';
const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'markettime' };
};

export function* fetchHiddenMarketList() {
	try {
			const hiddenMarketListResponse = yield call(API.get(createOptions()), `/public/all`);
			yield put(
				hiddenMarketListData({
					payload: {...hiddenMarketListResponse},
					loading: false,
				}),
			);
	} catch (error) {
		yield put(
			hiddenMarketListData({...initialHiddenMarketList}),
		);

	}
}