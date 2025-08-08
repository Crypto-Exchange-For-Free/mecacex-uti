import { getCsrfToken } from 'helpers';
import { WalletAPIResponse, Withdraw, withdrawHistoryData, WithdrawHistoryFetch } from 'modules';
import { call, put } from 'redux-saga/effects';
import { API, RequestOptions } from '../../../../api';

const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'wallet', headers: { 'X-CSRF-Token': csrfToken } };
};

export function* withdrawHistorySaga(action: WithdrawHistoryFetch) {
	try {
		if (action?.payload?.currency) {
			const res: WalletAPIResponse<Withdraw[]> = yield call(
				API.get(createOptions(getCsrfToken())),
				`/user/wallet/withdraw/withdraw-history?currency=${action?.payload?.currency}`,
			);

			yield put(
				withdrawHistoryData({
					payload: res.data,
					loading: false,
				}),
			);
		}
	} catch (error) {
		console.log('Error load withdraw history.', error);
	}
}
