import _get from 'lodash/get';
import { API } from 'api';
import { getCsrfToken } from 'helpers/getCsrfToken';
import { call, put } from 'redux-saga/effects';
import { popupData, popupError, PopupFetch } from '../actions';
import { IPopup } from '../types';
import { createOptionPopup } from './constants';

export function* popupFetchSaga(action: PopupFetch) {
    try {
        const urlSearchParams = new URLSearchParams();

        Object.entries(action?.payload || {}).forEach(([key, value]) => {
            if (value) {
                urlSearchParams.append(key, encodeURI(value));
            }
        });

        const response = yield call(
            API.get(createOptionPopup(getCsrfToken())),
            `/public/get-popups?${urlSearchParams.toString()}`,
        );
        const popups: IPopup[] = _get(response, 'data', []);
        yield put(popupData(popups));
    } catch (error) {
        yield put(
            popupError({
                code: 500,
                message: ['server.error'],
            }),
        );
    }
}
