import { API, RequestOptions } from 'api';
import { put, call } from 'redux-saga/effects';
import { getCsrfToken } from 'helpers';
import { ListingPack } from '../types';
import { ListingPacksGet, setListingPacksData } from '../actions/packs';

const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'listing', headers: { 'X-CSRF-Token': csrfToken } };
};

export function* getListingPacks(action: ListingPacksGet) {
	try {
		const packs: ListingPack[] = yield call(
			API.get(createOptions(getCsrfToken())),
			`/user/listing/packs?language=${action?.payload?.language}`,
		);
		yield put(
			setListingPacksData({
				payload: packs,
				loading: false,
			}),
		);
	} catch (error) {
		yield put(
			setListingPacksData({
				payload: [],
				loading: false,
			}),
		);
	}
}
