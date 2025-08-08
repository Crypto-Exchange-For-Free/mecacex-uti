import { API, RequestOptions } from 'api';
import { put, call } from 'redux-saga/effects';
import { getCsrfToken } from 'helpers';
import { ListingAssetSubmitionCreate, listingAssetSubmitionData } from '../actions/assetSubmition';
import { ListingLatestAssetSubmition } from '../types';
import { alertPush } from 'modules';

const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'listing', headers: { 'X-CSRF-Token': csrfToken } };
};

export function* createAssetSubmitionSaga(action: ListingAssetSubmitionCreate) {
	try {
		const listingAssetSubmitionResponse: ListingLatestAssetSubmition = yield call(
			API.post(createOptions(getCsrfToken())),
			`/user/listing/create`,
			action.payload,
		);

		yield put(
			listingAssetSubmitionData({
				payload: listingAssetSubmitionResponse,
				loading: false,
			}),
		);
		yield put(alertPush({ message: ['Create Listing AssetSubmition Order successfully'], type: 'success' }));
	} catch (error) {
		const { message } = error as { message: string[] };

		yield put(alertPush({ message: message, type: 'error' }));
		yield put(
			listingAssetSubmitionData({
				payload: {},
				loading: false,
			}),
		);
	}
}
