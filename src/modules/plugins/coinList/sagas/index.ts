import { takeLatest } from "redux-saga/effects";
import { COIN_LIST_DETAIL_FETCH, COIN_LIST_FETCH } from "../constants";
import { coinListFetchSaga } from "./coinListFetchSaga";
import { coinListDetailFetchSaga } from "./coinListDetailFetchSaga";

export function* rootCoinListSaga() {
    yield takeLatest(COIN_LIST_FETCH, coinListFetchSaga);
    yield takeLatest(COIN_LIST_DETAIL_FETCH, coinListDetailFetchSaga);
}