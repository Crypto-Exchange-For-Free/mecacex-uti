import { RootState } from "modules"
import { HiddenMarketListState, MemeMarketListState } from "./types"

export const selectHiddenMarketList = (state: RootState): HiddenMarketListState['payload']['data']['hiddenMarkets'] => state.plugins.marketTime.hiddenMarketList.payload.data.hiddenMarkets;
export const selectHiddenMarketLoading = (state: RootState): HiddenMarketListState['loading'] => state.plugins.marketTime.hiddenMarketList.loading;

export const selectMemeMarketList = (state: RootState): MemeMarketListState['payload']['data'] => state.plugins.marketTime.memeMarketList.payload.data;
export const selectMemeMarketLoading = (state: RootState): HiddenMarketListState['loading'] => state.plugins.marketTime.memeMarketList.loading;