import { API, RequestOptions } from 'api';
import { put, call } from 'redux-saga/effects';
import { getCsrfToken } from 'helpers';
import {
	PaypalDepositCreate,
	paypalDepositData,
	PaypalLatestDepositGet,
	getPaypalDepositHistory,
	latestPaypalDepositData,
	PaypalDepositUpdateTransactionID,
	getLatestPaypalDeposit,
} from '../actions/deposit';
import { PaypalLatestDeposit } from '../types';
import { alertPush, KeyLangGlobal } from 'modules';

const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'paypal', headers: { 'X-CSRF-Token': csrfToken } };
};

export function* getLatestDepositSaga(action: PaypalLatestDepositGet) {
	try {
		const latestPaypalDepositResponse: PaypalLatestDeposit = yield call(
			API.get(createOptions(getCsrfToken())),
			`/user/paypal_deposit/latest`,
		);
		yield put(
			latestPaypalDepositData({
				payload: latestPaypalDepositResponse,
				loading: false,
			}),
		);
	} catch (error) {
		yield put(
			latestPaypalDepositData({
				payload: {},
				loading: false,
			}),
		);
	}
}

export function* createDepositSaga(action: PaypalDepositCreate) {
	try {
		const paypalDepositResponse: PaypalLatestDeposit = yield call(
			API.post(createOptions(getCsrfToken())),
			`/user/paypal_deposit/create`,
			action.payload,
		);

		yield put(getLatestPaypalDeposit());

		yield put(getPaypalDepositHistory({ limit: 100 }));

		yield put(
			paypalDepositData({
				payload: paypalDepositResponse,
				loading: false,
			}),
		);
		yield put(alertPush({ message: ['Create Paypal Deposit Order successfully'], type: 'success' }));
	} catch (error) {
		const { message } = error as { message: string[] };

		yield put(alertPush({ message: message, type: 'error' }));
		yield put(
			paypalDepositData({
				payload: {},
				loading: false,
			}),
		);
	}
}

export function* updateDepositPaypalTransactionIDSaga(action: PaypalDepositUpdateTransactionID) {
	try {
		yield call(API.post(createOptions(getCsrfToken())), `/user/paypal_deposit/update`, action.payload);
		yield put(getLatestPaypalDeposit());
		yield put(getPaypalDepositHistory({ limit: 100 }));
		yield put(alertPush({ message: ['Update Paypal Transaction ID successfully'], type: 'success' }));
	} catch (error) {
		const { message } = error as { message: KeyLangGlobal[] };
		yield put(alertPush({ message: message, type: 'error' }));
		yield put(
			paypalDepositData({
				payload: {},
				loading: false,
			}),
		);
	}
}
