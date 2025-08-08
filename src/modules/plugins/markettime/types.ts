import { CommonState } from 'modules/types';

export interface HiddenMarket {
    marketId: string;
    startTime: string;
}
export interface MemeMarket {
    id: string;
    marketId: string;
}
export interface MarketTimeResponse<T> {
    data: T;
}

export interface HiddenMarketListState extends CommonState {
    payload: MarketTimeResponse<{ hiddenMarkets: HiddenMarket[] }>;
    loading: boolean;
}

export interface MemeMarketListState extends CommonState {
    payload: MarketTimeResponse<Set<string>>;
    loading: boolean;
}
