import { call, put } from "redux-saga/effects";
import { coinListData, coinListDetailData, coinListDetailError } from "../actions";
import { coinListRequestOptions } from "../constants";
import { API } from "api";
import { alertPush } from "modules/public/alert";
import { CoinListDetailFetchAction } from "../types";

export function* coinListDetailFetchSaga({ payload: currencyId }: CoinListDetailFetchAction) {
    const endpoint = `/public/token/detail/${currencyId}`;

    try {
        const { data } = yield(call(API.get(coinListRequestOptions), endpoint));
        if (data) yield put(coinListDetailData(data));
        else {
            yield put(coinListDetailError());
            yield put(alertPush({
                type: 'error',
                code: data.httpStatusCode,
                message: ["Error Code"]
            }))
        }
    } catch (e) {
        yield put(coinListDetailError());
    }
}