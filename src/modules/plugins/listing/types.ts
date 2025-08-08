import { CommonState } from '../../../modules/types';

export enum ListingType {
	Listing = 'listing',
}
export interface ListingLatestAssetSubmition {
	id?: string;
	listingTransactionId?: string;
	amount?: number;
	assetSubmitionFee?: number;
	status?: 0 | 1 | 2 | 3;
	createdAt?: Date;
}
export interface ListingAssetSubmitionState extends CommonState {
	payload: ListingLatestAssetSubmition;
	loading: boolean;
}

export interface ListingLatestAssetSubmitionState extends CommonState {
	payload: ListingLatestAssetSubmition;
	loading: boolean;
}

export interface ListingAssetSubmitionHistory {
	id: string;
	listingTransactionId: string;
	amount: number;
	assetSubmitionFee: number;
	status: 0 | 1 | 2 | 3;
	createdAt: Date;
}

export interface ListingAssetSubmitionHistoryState extends CommonState {
	payload: ListingAssetSubmitionHistory[];
	loading: boolean;
}

export interface ListingPack {
	id: string;
	coin_types: string[];
	type: string;
	markets: string[];
	max_select_markets: number;
	fee: string;
	html: string;
}

export interface ListingPacksState extends CommonState {
	payload: ListingPack[];
	loading: boolean;
}
