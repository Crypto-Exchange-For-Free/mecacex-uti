// tslint:disable-next-line
import { call, put } from 'redux-saga/effects';
import { API, RequestOptions } from '../../../../api';
import { getCsrfToken, getOrderAPI } from '../../../../helpers';
import { alertPush, userOpenOrdersFetch } from '../../../index';
import { ordersCancelAllData, ordersCancelAllError, OrdersCancelAllFetch } from '../actions';

const ordersCancelAllOptions = (csrfToken?: string): RequestOptions => {
	return {
		apiVersion: getOrderAPI(),
		headers: { 'X-CSRF-Token': csrfToken },
	};
};

export function* ordersCancelAllSaga(action: OrdersCancelAllFetch) {
	try {
		yield call(API.post(ordersCancelAllOptions(getCsrfToken())), '/market/orders/cancel', action.payload);

		yield put(ordersCancelAllData());

		yield put(alertPush({ message: ['success.order.cancelling.all'], type: 'success' }));

		if (action.payload?.market) {
			yield put(
				userOpenOrdersFetch({
					marketId: action.payload?.market,
				}),
			);
		}
	} catch (error) {
		yield put(ordersCancelAllError());
		yield put(alertPush({ message: Array.isArray(error?.message) ? error?.message : [error?.message], code: error?.code, type: 'error' }));
	}
}
