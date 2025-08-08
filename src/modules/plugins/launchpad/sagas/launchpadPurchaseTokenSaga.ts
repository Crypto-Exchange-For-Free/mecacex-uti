import { API } from 'api';
import { getCsrfToken } from 'helpers/getCsrfToken';
import SessionStorePreSale from 'helpers/SessionStorePreSale';
import { call, put } from 'redux-saga/effects';
import {
    hideModal,
    launchpadHistoryFetch,
    launchpadPaymentData,
    launchpadPaymentError,
    LaunchpadPaymentPost,
    launchpadPaymentReset,
    resetEstimateBonus,
} from '../actions';
import { IPayment, LaunchpadPaymentFetchPayload } from '../types';
import { createOptionLaunchpad } from './constants';

export function* launchpadPurchaseTokenSaga(action: LaunchpadPaymentPost) {
    try {
        const formatPayload: LaunchpadPaymentFetchPayload = {
            projectId: action.payload.projectId,
            paymentMethodId: action.payload.paymentMethodId,
            paymentAmount: Number(action.payload.paymentAmount),
        };
        const paymentResponse: IPayment = yield call(
            API.post(createOptionLaunchpad(getCsrfToken())),
            '/user/purchase-token',
            formatPayload,
        );
        yield put(launchpadPaymentData(paymentResponse));
        // handle modal state

        // refetch history
        yield put(
            launchpadHistoryFetch({
                id: action.payload.projectId,
            }),
        );
        // Save transaction ID to session storage
        if (paymentResponse.transactionId) {
            SessionStorePreSale.addTransactionId(paymentResponse.transactionId);
        }

        yield put(launchpadPaymentReset());
        yield put(resetEstimateBonus());
        yield put(hideModal());
    } catch (error) {
        yield put(
            launchpadPaymentError({
                code: error?.code,
                message: error?.message?.message                
            }),
        );
    }
}
