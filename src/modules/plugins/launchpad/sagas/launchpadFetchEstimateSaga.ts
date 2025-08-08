import { API } from 'api';
import { getCsrfToken } from 'helpers/getCsrfToken';
import { call, put } from 'redux-saga/effects';
import { estimateBonusData, estimateBonusError, LaunchpadEstimateBonusFetch } from '../actions';
import { LaunchpadEstimateBonusFetchPayload } from '../types';
import { createOptionLaunchpad } from './constants';

export function* launchpadFetchEstimateSaga(action: LaunchpadEstimateBonusFetch) {
    try {
        const formatPayload: LaunchpadEstimateBonusFetchPayload = {
            projectId: action.payload.projectId,
            paymentMethodId : action.payload.paymentMethodId,
            amount: Number(action.payload.amount),
        };
        
        const estimate = yield call(
            API.post(createOptionLaunchpad(getCsrfToken())),
            `/public/project/estimate-bonus`,
            formatPayload,
        );

        yield put(estimateBonusData(estimate));
    } catch (error) {
        yield put(
            estimateBonusError({
                code: 500,
                message: ['server.error'],
            }),
        );
    }
}
