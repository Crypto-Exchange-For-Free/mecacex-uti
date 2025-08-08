import { takeLatest } from 'redux-saga/effects';
import { LISTING_ASSET_SUBMITION_CREATE, LISTING_PACKS_GET } from '../constants';

import { createAssetSubmitionSaga } from './assetSubmition';
import { getListingPacks } from './packs';

export function* rootListingSaga() {
	yield takeLatest(LISTING_ASSET_SUBMITION_CREATE, createAssetSubmitionSaga);
	yield takeLatest(LISTING_PACKS_GET, getListingPacks);
}
