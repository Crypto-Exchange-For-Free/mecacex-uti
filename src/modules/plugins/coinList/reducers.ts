import { COIN_LIST_DATA, COIN_LIST_DETAIL_DATA, COIN_LIST_DETAIL_ERROR, COIN_LIST_DETAIL_FETCH, COIN_LIST_ERROR, COIN_LIST_FETCH } from "./constants";
import { CoinListAction, CoinListDetailAction, CoinListDetailState, CoinListState } from "./types";

const coinListInitState: CoinListState = {
    status: "initial",
    loading: false,
    coinList: [],
    totalPageCount: 0,
}

export function coinListReducer(state: CoinListState = coinListInitState, action: CoinListAction): CoinListState {
    switch (action.type) {
        case COIN_LIST_FETCH:
            return {
                ...state,
                status: "loading",
                loading: true,
            }
        case COIN_LIST_DATA:
            return {
                ...state,
                status: "success",
                loading: false,
                coinList: action.payload.tokens,
                totalPageCount: action.payload.totalPageCount
            }
        case COIN_LIST_ERROR:
            return {
                ...coinListInitState,
                status: "failure",
            }
        default:
            return state;
    }
}

const coinListDetailInitState: CoinListDetailState = {
    status: "initial",
    loading: false,
    coinListDetail: {
        id: "init",
        currencyId: "init",
        title: "init",
        information: "init",
        officialWebsite: "init",
        releaseDate: new Date(),
        maximumSupply: 0.0,
        createdAt: new Date(),
        updatedAt: new Date(),
        position: 0,
        blockchainExplorerDisplay: "init",
        blockchainType: "init",
        blockchainExplorerUrl: "init",
        tokenSocials: [],
    }
}

export function coinListDetailReducer(state: CoinListDetailState = coinListDetailInitState, action: CoinListDetailAction) {
    switch (action.type) {
        case COIN_LIST_DETAIL_FETCH:
            return {
                ...state,
                loading: true,
                status: "loading",
            };
        case COIN_LIST_DETAIL_DATA:
            return {
                ...state,
                loading: false,
                status: "success",
                coinListDetail: action.payload
            };
        case COIN_LIST_DETAIL_ERROR:
            return {
                ...state,
                loading: false,
                status: "failure",
                coinListDetail: {...coinListDetailInitState, currencyId: "error"} as CoinListDetailState
            }
        default:
            return state;
    }
}