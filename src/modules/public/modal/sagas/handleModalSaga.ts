import { put } from 'redux-saga/effects';
import { modalData, ModalPush } from '../actions';

export function* handleModalSaga(action: ModalPush) {
    yield put(modalData(action.payload));
}
