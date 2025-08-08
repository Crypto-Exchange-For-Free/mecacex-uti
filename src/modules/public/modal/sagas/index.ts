// tslint:disable-next-line
import { takeEvery } from 'redux-saga/effects';
import { MODAL_PUSH } from '../constants';
import { handleModalSaga } from './handleModalSaga';

export function* rootHandleModalSaga() {
    yield takeEvery(MODAL_PUSH, handleModalSaga);
}
