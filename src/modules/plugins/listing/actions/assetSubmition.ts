import { TokenAsset } from 'plugins/Listing/screens/SubmitAssetsScreen';
import { LISTING_ASSET_SUBMITION_CREATE, LISTING_ASSET_SUBMITION_DATA } from '../constants';
import { ListingAssetSubmitionState } from '../types';

export interface ListingAssetSubmitionCreate {
	type: typeof LISTING_ASSET_SUBMITION_CREATE;
	payload: TokenAsset;
}

export interface ListingAssetSubmitionData {
	type: typeof LISTING_ASSET_SUBMITION_DATA;
	payload: ListingAssetSubmitionState;
}

export type ListingAssetSubmitionAction = ListingAssetSubmitionCreate | ListingAssetSubmitionData;

export const createListingAssetSubmition = (payload: ListingAssetSubmitionCreate['payload']): ListingAssetSubmitionCreate => ({
	type: LISTING_ASSET_SUBMITION_CREATE,
	payload,
});

export const listingAssetSubmitionData = (payload: ListingAssetSubmitionData['payload']): ListingAssetSubmitionData => ({
	type: LISTING_ASSET_SUBMITION_DATA,
	payload,
});
