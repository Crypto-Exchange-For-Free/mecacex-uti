import { API, RequestOptions } from 'api';
import { call, put } from 'redux-saga/effects';
import { getCsrfToken } from 'helpers';
import {
	PaypalWithdrawCreate,
	paypalWithdrawHistoryData,
	PaypalWithdrawHistoryGet,
	getPaypalWithdrawHistory,
} from '../actions/withdraw';
import { PaypalWithdrawHistory } from '../types';
import { alertPush, KeyLangGlobal } from 'modules';
const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'paypal', headers: { 'X-CSRF-Token': csrfToken } };
};

export function* createPaypalWithdraw(action: PaypalWithdrawCreate) {
	try {
		const { amount, otp, email } = action.payload;
		
		if (!amount) {
			yield put(alertPush({ message: ['Missing Withdrawal Amount' as KeyLangGlobal], type: 'error' }));
		}

		if (!otp) {
			yield put(alertPush({ message: ['Missing OTP code' as KeyLangGlobal], type: 'error' }));
		}

		if (!email) {
			yield put(alertPush({ message: ['Missing Email'], type: 'error' }));
		}

		yield call(API.post(createOptions(getCsrfToken())), `/user/paypal_withdraw/create`, action.payload);
		yield put(alertPush({ message: ['Withdraw successfully'], type: 'success' }));
		yield put(getPaypalWithdrawHistory({}));
	} catch (error) {
		const { message } = error as { message: string[] };
		yield put(alertPush({ message: message, type: 'error' }));
	}
}

export function* getWithdrawHistory(action: PaypalWithdrawHistoryGet) {
	try {
		const withdrawHistoriesResponse: PaypalWithdrawHistory[] = yield call(
			API.get(createOptions(getCsrfToken())),
			`/user/paypal_withdraw/histories`,
		);
		yield put(
			paypalWithdrawHistoryData({
				payload: withdrawHistoriesResponse,
				loading: false,
			}),
		);
	} catch (error) {
		yield put(
			paypalWithdrawHistoryData({
				payload: [],
				loading: false,
			}),
		);
	}
}
