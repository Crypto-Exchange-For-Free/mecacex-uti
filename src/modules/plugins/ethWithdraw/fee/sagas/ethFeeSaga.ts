import { API, RequestOptions } from 'api';
import { getCsrfToken } from 'helpers';
import { call, put } from 'redux-saga/effects';

import { ethFeeData, ethFeeError, ETHFeeFetch } from '../actions';
import { WalletAPIResponse } from 'modules/user/wallets';
import { ETHFee } from '../types';
const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'wallet', headers: { 'X-CSRF-Token': csrfToken } };
};
export function* ethFeeSaga(action: ETHFeeFetch) {
	try {
		const res: WalletAPIResponse<ETHFee[]> = yield call(API.get(createOptions(getCsrfToken())), '/user/wallet/eth-fee');
		yield put(ethFeeData(res.data));
	} catch (error) {
		yield put(ethFeeError(error));
	}
}
