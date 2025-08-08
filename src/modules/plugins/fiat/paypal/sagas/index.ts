import { takeLatest } from 'redux-saga/effects';
import {
	PAYPAL_DEPOSIT_CREATE,
	PAYPAL_DEPOSIT_HISTORY_GET,
	PAYPAL_DEPOSIT_LATEST_GET,
	PAYPAL_DEPOSIT_UPDATE_TRANSACTION_ID,
	PAYPAL_WITHDRAW_CREATE,
	PAYPAL_WITHDRAW_HISTORY_GET,
} from '../constants';

import { createDepositSaga, getLatestDepositSaga, updateDepositPaypalTransactionIDSaga } from './deposit';
import { getDepositHistorySaga } from './history';
import { createPaypalWithdraw, getWithdrawHistory } from './withdraws';

export function* rootPaypalSaga() {
	yield takeLatest(PAYPAL_DEPOSIT_CREATE, createDepositSaga);
	yield takeLatest(PAYPAL_DEPOSIT_LATEST_GET, getLatestDepositSaga);
	yield takeLatest(PAYPAL_DEPOSIT_HISTORY_GET, getDepositHistorySaga);
	yield takeLatest(PAYPAL_DEPOSIT_UPDATE_TRANSACTION_ID, updateDepositPaypalTransactionIDSaga);
	yield takeLatest(PAYPAL_WITHDRAW_CREATE, createPaypalWithdraw);
	yield takeLatest(PAYPAL_WITHDRAW_HISTORY_GET, getWithdrawHistory);
}
