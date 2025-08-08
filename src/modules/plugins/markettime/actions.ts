import {
    HIDDEN_MARKET_LIST_DATA,
    HIDDEN_MARKET_LIST_FETCH,
    MEME_MARKET_LIST_DATA,
    MEME_MARKET_LIST_ERROR,
    MEME_MARKET_LIST_FETCH,
} from './constants';
import { HiddenMarketListState, MemeMarketListState } from './types';

export interface HiddenMarketListData {
    type: typeof HIDDEN_MARKET_LIST_DATA;
    payload: HiddenMarketListState;
}

export interface HiddenMarketListFetch {
    type: typeof HIDDEN_MARKET_LIST_FETCH;
}
export interface MemeMarketListData {
    type: typeof MEME_MARKET_LIST_DATA;
    payload: MemeMarketListState;
}

export interface MemeMarketListFetch {
    type: typeof MEME_MARKET_LIST_FETCH;
}
export interface MemeMarketListError {
    type: typeof MEME_MARKET_LIST_ERROR;
}
export type MarketTimeAction =
    | HiddenMarketListFetch
    | HiddenMarketListData
    | MemeMarketListData
    | MemeMarketListFetch
    | MemeMarketListError;

export const fetchhiddenMarketList = (): HiddenMarketListFetch => ({
    type: HIDDEN_MARKET_LIST_FETCH,
});
export const hiddenMarketListData = (
    payload: HiddenMarketListData['payload'],
): HiddenMarketListData => ({
    type: HIDDEN_MARKET_LIST_DATA,
    payload,
});

export const fetchMemeMarketList = (): MemeMarketListFetch => ({
    type: MEME_MARKET_LIST_FETCH,
});

export const memeMarketListData = (payload: MemeMarketListData['payload']): MemeMarketListData => ({
    type: MEME_MARKET_LIST_DATA,
    payload,
});

export const memeMarketListError = (): MemeMarketListError => ({
    type: MEME_MARKET_LIST_ERROR,
});
