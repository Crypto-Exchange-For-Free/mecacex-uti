import { ListingPacksState } from '..';
import { ListingPacksAction } from '../actions/packs';
import { LISTING_PACKS_GET, LISTING_PACKS_DATA } from '../constants';

const initialListingPacks: ListingPacksState = {
	payload: [],
	loading: false,
};

export const listingPacksReducer = (state = initialListingPacks, action: ListingPacksAction): ListingPacksState => {
	switch (action.type) {
		case LISTING_PACKS_GET:
			return {
				...state,
				loading: true,
			};
		case LISTING_PACKS_DATA:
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
