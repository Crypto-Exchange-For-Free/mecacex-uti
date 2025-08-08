// tslint:disable-next-line
import { call, put } from 'redux-saga/effects';
import { API, RequestOptions } from '../../../../api';
import { getCsrfToken } from '../../../../helpers';
import { alertPush, withdrawHistoryFetch, withdrawLimitFetchRemains } from '../../../index';
import { walletsWithdrawCcyData, WalletsWithdrawCcyFetch } from '../actions';
import { currentLang } from './../../../public/i18n/reducer';

const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'wallet', headers: { 'X-CSRF-Token': csrfToken } };
};

export function* walletsWithdrawCcySaga(action: WalletsWithdrawCcyFetch) {
	try {
		yield put(walletsWithdrawCcyData({ withdrawProcess: 30, showProcessPopup: true, isFinish: false }));
		yield call(API.post(createOptions(getCsrfToken())), `/user/wallet/withdraw?lang=${currentLang()}`, action.payload);
		yield put(walletsWithdrawCcyData({ withdrawProcess: 100, showProcessPopup: true, isFinish: true, status: 'success' }));
		yield put(withdrawHistoryFetch({currency:action.payload.currency}))
	} catch (error) {
		const err = error as { code: number; message: string[] };
		const { message } = err;

		yield put(
			walletsWithdrawCcyData({
				withdrawProcess: 80,
				showProcessPopup: true,
				isFinish: true,
				status: 'fail',
				reason: message.join(' 😵 '),
			}),
		);
		return error;
	}

	return yield put(withdrawLimitFetchRemains());
}
