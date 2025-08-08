import { RootState } from '../../index';

export const selectListingAssetSubmitionData = (state: RootState) => state.plugins.listing.createAssetSubmition.payload;
export const selectListingPacksData = (state: RootState) => state.plugins.listing.getPacks.payload;
export const selectListingPacksLoading = (state: RootState) => state.plugins.listing.getPacks.loading;
