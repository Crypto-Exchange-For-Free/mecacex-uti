import { takeLatest } from 'redux-saga/effects';
import { POPUP_FETCH } from '../constants';
import { popupFetchSaga } from './popupFetchSaga';

export function* rootPopupSaga() {
    yield takeLatest(POPUP_FETCH, popupFetchSaga);
}
