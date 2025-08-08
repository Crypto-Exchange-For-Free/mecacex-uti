import { getCsrfToken } from 'helpers';
import { API, RequestOptions } from '../../../../api';
import { call, put } from 'redux-saga/effects';
import { WalletAPIResponse, walletsWithdrawLimitData, WalletsWithdrawLimitFetch, WithdrawLimit } from 'modules';

const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'wallet', headers: { 'X-CSRF-Token': csrfToken } };
};

export function* walletsWithdrawLimitSaga(action: WalletsWithdrawLimitFetch) {
	try {
		const res: WalletAPIResponse<WithdrawLimit> = yield call(
			API.get(createOptions(getCsrfToken())),
			'/user/wallet/withdraw-limit',
		);
		yield put(
			walletsWithdrawLimitData({
				payload: { isLimitWithdraw: res.data.isLimitWithdraw },
				loading: false,
			}),
		);
	} catch (error) {
		yield put(
			walletsWithdrawLimitData({
				payload: { isLimitWithdraw: false },
				loading: false,
			}),
		);
	}
}
