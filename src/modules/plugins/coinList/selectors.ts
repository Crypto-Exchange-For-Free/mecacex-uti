import { RootState } from "modules";
import { CoinListDetailState, CoinListState } from "./types";

export function selectCoinList(state: RootState): CoinListState {
    return state.plugins.coinList.coinList;
}

export function selectCoinListDetail(state: RootState): CoinListDetailState {
    return state.plugins.coinList.coinListDetail;
}