import { COIN_LIST_DATA, COIN_LIST_DETAIL_DATA, COIN_LIST_DETAIL_ERROR, COIN_LIST_DETAIL_FETCH, COIN_LIST_ERROR, COIN_LIST_FETCH } from "./constants";
import { CoinListDataAction, CoinListFetchAction, CoinListFetchPayload } from "./types";

export function coinListFetch(payload?: CoinListFetchPayload): CoinListFetchAction {
    return {
        type: COIN_LIST_FETCH,
        payload
    }
}

export function coinListData(payload: CoinListDataAction['payload']): CoinListDataAction {
    return {
        type: COIN_LIST_DATA,
        payload
    }
}

export function coinListError() {
    return {
        type: COIN_LIST_ERROR,
    }
}

export function coinListDetailFetch(currencyId: string) {
    return {
        type: COIN_LIST_DETAIL_FETCH,
        payload: currencyId,
    }
}

export function coinListDetailData(coinDetail: CoinListDataAction['payload']) {
    return {
        type: COIN_LIST_DETAIL_DATA,
        payload: coinDetail,
    }
}

export function coinListDetailError() {
    return {
        type: COIN_LIST_DETAIL_ERROR,
    }
}