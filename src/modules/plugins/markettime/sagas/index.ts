import { takeLatest } from "redux-saga/effects";
import { HIDDEN_MARKET_LIST_FETCH, MEME_MARKET_LIST_FETCH } from "../constants";
import { fetchHiddenMarketList } from "./hiddenMarketList";
import { fetchMemeMarketList } from "./memeMarketList";

export function* rootMarketTimeSaga() {
	yield takeLatest(HIDDEN_MARKET_LIST_FETCH, fetchHiddenMarketList);
	yield takeLatest(MEME_MARKET_LIST_FETCH, fetchMemeMarketList);
	
}