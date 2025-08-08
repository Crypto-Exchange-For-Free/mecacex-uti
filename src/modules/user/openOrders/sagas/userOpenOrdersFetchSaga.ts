// tslint:disable-next-line
import { call, put } from 'redux-saga/effects';
import { API, RequestOptions } from '../../../../api';
import { alertPush } from '../../../public/alert';
import { userOpenOrdersData, userOpenOrdersError, UserOpenOrdersFetch } from '../actions';

const ordersOptions: RequestOptions = {
	apiVersion: 'peatio',
};

export function* userOpenOrdersFetchSaga(action: UserOpenOrdersFetch) {
	try {
		const { marketId } = action.payload;
		const list = yield call(API.get(ordersOptions), `/market/orders?market=${marketId}&state=wait`);

		yield put(userOpenOrdersData(list));
	} catch (error) {
		yield put(userOpenOrdersError());
		yield put(alertPush({ message: Array.isArray(error?.message) ? error?.message : [error?.message], code: error?.code, type: 'error' }));
	}
}
