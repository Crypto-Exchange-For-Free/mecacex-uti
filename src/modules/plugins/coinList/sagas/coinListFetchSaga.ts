import { API } from "api"
import { call, put } from "redux-saga/effects"
import { coinListData, coinListError } from "../actions";
import { alertPush } from "modules/public/alert";
import { CoinListFetchAction } from "../types";
import { COIN_LIST_PAGE_SIZE, coinListRequestOptions } from "../constants";

export function* coinListFetchSaga({ payload }: CoinListFetchAction) {
    const page = payload?.page || 1;
    const pageSize = payload?.pageSize || COIN_LIST_PAGE_SIZE;
    const search = payload?.search || "";
    const endpoint = `/public/tokens?page=${page}&pageSize=${pageSize}&search=${search}`;

    try {
        const data = yield call(API.get(coinListRequestOptions), endpoint);
        if (data.data) yield put(coinListData({
            tokens: data.data.tokens,
            totalPageCount: data.data.totalPageCount
        }));
        else {
            yield put(coinListError());
            yield put(alertPush({
                type: 'error',
                code: data.httpStatusCode,
                message: ["Error Code"]
            }))
        }
    } catch (err) {
        yield put(coinListError());
    }
}