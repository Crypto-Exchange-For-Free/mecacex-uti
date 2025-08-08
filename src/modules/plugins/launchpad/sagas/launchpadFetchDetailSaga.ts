import { API } from 'api';
import { getCsrfToken } from 'helpers/getCsrfToken';
import { call, put } from 'redux-saga/effects';
import { launchpadDetailData, launchpadDetailError, LaunchpadDetailFetch } from '../actions';
import { createOptionLaunchpad } from './constants';

export function* launchpadFetchDetailSaga(action: LaunchpadDetailFetch) {
    try {
        const { projectId, language } = action.payload;
        const selectLanguage = language || 'en';
        const launchpad = yield call(
            API.get(createOptionLaunchpad(getCsrfToken())),
            `/public/project/${projectId}?language=${selectLanguage}`,
        );

        yield put(launchpadDetailData(launchpad));
    } catch (error) {
        yield put(
            launchpadDetailError({
                code: 500,
                message: ['server.error'],
            }),
        );
    }
}
