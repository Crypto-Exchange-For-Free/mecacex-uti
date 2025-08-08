
import { MarketTimeAction } from "./actions";
import { HIDDEN_MARKET_LIST_DATA, HIDDEN_MARKET_LIST_FETCH, MEME_MARKET_LIST_DATA, MEME_MARKET_LIST_ERROR, MEME_MARKET_LIST_FETCH } from "./constants";
import { HiddenMarketListState, MemeMarketListState } from "./types";

export const initialHiddenMarketList: HiddenMarketListState = {
	payload: { data: { hiddenMarkets: [] } },
	loading: false,
};
export const initialMemeMarketList: MemeMarketListState = {
	payload: { data: new Set()  },
	loading: false,
};
export const HiddenMarketListReducer = (state =  initialHiddenMarketList, action: MarketTimeAction): HiddenMarketListState => {
    switch(action.type){
        case HIDDEN_MARKET_LIST_FETCH:{
            return {
				...state,
				loading: true,
			};
        }
        case HIDDEN_MARKET_LIST_DATA:{
            const { payload, loading } = action.payload;
			return {
				...state,
				payload: payload,
				loading: loading,
			};
        }	
        default: return state;
    }
}

export const MemeMarketListReducer = (state =  initialMemeMarketList, action: MarketTimeAction): MemeMarketListState => {
    switch(action.type){
        case MEME_MARKET_LIST_FETCH:{
            return {
				...state,
				loading: true,
			};
        }
        case MEME_MARKET_LIST_DATA:{
            const { payload, loading } = action.payload;
			return {
				...state,
				payload: payload,
				loading: loading,
			};
        }	
		case MEME_MARKET_LIST_ERROR:{
			return {
				...state,
				loading: false,
			};
        }	
        default: return state;
    }
}