import { API } from 'api';
import { getCsrfToken } from 'helpers/getCsrfToken';
import { call, put } from 'redux-saga/effects';
import { launchpadHistoryData, launchpadHistoryError, LaunchpadHistoryFetch } from '../actions';
import { createOptionLaunchpad } from './constants';

export function* launchpadFetchHistorySaga(action: LaunchpadHistoryFetch) {
    try {
        const { id, language } = action.payload;
        const endpoint = `/user/transactions/${id || ''}?language=${language || 'en'}`;
        const history = yield call(API.get(createOptionLaunchpad(getCsrfToken())), endpoint);

        yield put(launchpadHistoryData(history));
    } catch (error) {
        yield put(
            launchpadHistoryError({
                code: 500,
                message: ['server.error'],
            }),
        );
    }
}
