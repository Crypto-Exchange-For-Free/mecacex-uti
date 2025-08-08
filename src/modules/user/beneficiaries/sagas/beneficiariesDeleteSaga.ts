// tslint:disable-next-line
import { call, put } from 'redux-saga/effects';
import { API, RequestOptions } from '../../../../api';
import { getCsrfToken } from '../../../../helpers';
import { alertPush } from '../../../index';
import {
    BeneficiariesDelete,
    beneficiariesDeleteData,
    beneficiariesDeleteError,
    beneficiariesFetch,
} from '../actions';

const createOptions = (csrfToken?: string, address: string): RequestOptions => {
    return { apiVersion: 'wallet', headers: { 'X-CSRF-Token': csrfToken } };
};

export function* beneficiariesDeleteSaga(action: BeneficiariesDelete) {
    try {
        yield call(
            API.post(createOptions(getCsrfToken(), action.payload.address)),
            `/user/wallet/beneficiary/${action.payload.id}`,
            {
                address: action.payload.address,
            },
        );
        yield put(beneficiariesDeleteData({ id: action.payload.id }));
        yield put(beneficiariesFetch());
        yield put(alertPush({ message: ['success.beneficiaries.deleted'], type: 'success' }));
    } catch (error) {
        const err = error as { code: number; message: string[] };
        if (err.code === 400) {
            yield put(
                alertPush({
                    message: ['error.beneficiaries.withdrawing'],
                    code: error.code,
                    type: 'error',
                }),
            );
        } else yield put(alertPush({ message: Array.isArray(error?.message) ? error?.message : [error?.message], code: error?.code, type: 'error' }));
        yield put(beneficiariesDeleteError(error));
    }
}
