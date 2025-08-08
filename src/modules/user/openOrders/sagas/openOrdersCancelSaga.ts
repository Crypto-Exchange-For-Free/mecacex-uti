// tslint:disable-next-line
import { call, put, select } from 'redux-saga/effects';
import { API, isFinexEnabled, RequestOptions } from '../../../../api';
import { getCsrfToken, getOrderAPI } from '../../../../helpers';
import { Market, alertPush, selectCurrentMarket } from '../../../index';
import { openOrdersCancelError, OpenOrdersCancelFetch, userOpenOrdersFetch } from '../actions';

const ordersCancelOptions = (csrfToken?: string): RequestOptions => {
	return {
		apiVersion: getOrderAPI(),
		headers: { 'X-CSRF-Token': csrfToken },
	};
};

export function* openOrdersCancelSaga(action: OpenOrdersCancelFetch) {
	try {
		const {
			order: { id, uuid },
		} = action.payload;
		if (isFinexEnabled()) {
			if (uuid) {
				yield call(API.post(ordersCancelOptions(getCsrfToken())), `/market/orders/cancel/${uuid}`, { uuid });
			} else {
				yield call(API.post(ordersCancelOptions(getCsrfToken())), `/market/orders/cancel/${id}`, { id });
			}
		} else {
			if (uuid) {
				yield call(API.post(ordersCancelOptions(getCsrfToken())), `/market/orders/${uuid}/cancel`, { uuid });
			} else {
				yield call(API.post(ordersCancelOptions(getCsrfToken())), `/market/orders/${id}/cancel`, { id });
			}
		}
		yield put(alertPush({ message: ['success.order.cancelling'], type: 'success' }));

		const market: Market | undefined = yield select(selectCurrentMarket);
		if (market) {
			yield put(
				userOpenOrdersFetch({
					marketId: market.id,
				}),
			);
		}
	} catch (error) {
		yield put(openOrdersCancelError());
		yield put(alertPush({ message: Array.isArray(error?.message) ? error?.message : [error?.message], code: error?.code, type: 'error' }));
	}
}
