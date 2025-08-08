import { API, RequestOptions } from 'api';
import { put, call } from 'redux-saga/effects';
import { getCsrfToken } from 'helpers';
import { paypalDepositHistoryData, PaypalDepositHistoryGet } from '..';

const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'paypal', headers: { 'X-CSRF-Token': csrfToken } };
};

export function* getDepositHistorySaga(action: PaypalDepositHistoryGet) {
	try {
		const { depositList } = yield call(API.get(createOptions(getCsrfToken())), `/user/paypal_deposit/histories`);

		yield put(
			paypalDepositHistoryData({
				payload: depositList,
				loading: false,
			}),
		);
	} catch (error) {
		yield put(
			paypalDepositHistoryData({
				payload: [],
				loading: false,
			}),
		);
	}
}
