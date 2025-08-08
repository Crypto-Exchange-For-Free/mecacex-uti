import { ListingAssetSubmitionAction } from '../actions/assetSubmition';

import { LISTING_ASSET_SUBMITION_CREATE, LISTING_ASSET_SUBMITION_DATA } from '../constants';
import { ListingAssetSubmitionState } from '../types';

const initialListingAssetSubmition: ListingAssetSubmitionState = {
	payload: {},
	loading: false,
};

export const listingAssetSubmitionReducer = (
	state = initialListingAssetSubmition,
	action: ListingAssetSubmitionAction,
): ListingAssetSubmitionState => {
	switch (action.type) {
		case LISTING_ASSET_SUBMITION_CREATE:
			return {
				...state,
				loading: true,
			};
		case LISTING_ASSET_SUBMITION_DATA:
			const { payload, loading } = action.payload;

			return {
				...state,
				payload: payload,
				loading: loading,
			};

		default:
			return state;
	}
};
