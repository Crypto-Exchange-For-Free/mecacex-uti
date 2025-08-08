import { API, RequestOptions } from "api";
import { ourTeamData } from "modules";
import { call, put } from "redux-saga/effects";
import { ourTeamError } from "../action";
import { alertPush } from "modules/public/alert";

const ourTeamOptions: RequestOptions = {
    apiVersion: 'team',
}

export function* ourTeamFetchSaga() {
    try {
        const data = yield call(API.get(ourTeamOptions), '/all');
        if (data.data) yield put(ourTeamData(data.data));
        else {
            yield put(ourTeamError());
            yield put(alertPush({
                type: 'error',
                code: data.httpStatusCode,
                message: ['Error code']
            }));
        }
    } catch(err) {
        yield put(ourTeamError());
    }
}