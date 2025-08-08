import { ListingPacksState } from '..';
import { LISTING_PACKS_DATA, LISTING_PACKS_GET } from '../constants';

export interface ListingPacksGet {
	type: typeof LISTING_PACKS_GET;
	payload: {
		language: string;
	};
}

export interface ListingPacksData {
	type: typeof LISTING_PACKS_DATA;
	payload: ListingPacksState;
}

export type ListingPacksAction = ListingPacksGet | ListingPacksData;

export const getListingPacks = (payload: ListingPacksGet['payload']): ListingPacksGet => ({
	type: LISTING_PACKS_GET,
	payload,
});

export const setListingPacksData = (payload: ListingPacksData['payload']): ListingPacksData => ({
	type: LISTING_PACKS_DATA,
	payload,
});
