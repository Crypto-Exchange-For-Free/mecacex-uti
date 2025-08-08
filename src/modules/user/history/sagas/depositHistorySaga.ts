import { getCsrfToken } from 'helpers';
import { Deposit, depositHistoryData, DepositHistoryFetch, WalletAPIResponse } from 'modules';
import { call, put } from 'redux-saga/effects';
import { API, RequestOptions } from '../../../../api';

const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'wallet', headers: { 'X-CSRF-Token': csrfToken } };
};

export function* depositsHistorySaga(action: DepositHistoryFetch) {
	try {
		const res: WalletAPIResponse<Deposit[]> = yield call(
			API.get(createOptions(getCsrfToken())),
			`/user/wallet/deposit/deposit-history?currency=${action?.payload?.currency}`,
		);

		yield put(
			depositHistoryData({
				payload: res.data,
				loading: false,
			}),
		);
	} catch (error) {
		console.log('Error load deposit history.', error);
	}
}
