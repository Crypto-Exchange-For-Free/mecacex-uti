import { API } from 'api';
import { getCsrfToken } from 'helpers/getCsrfToken';
import { call, put } from 'redux-saga/effects';
import { launchpadData, launchpadError, LaunchpadFetch } from '../actions';
import { ILaunchpad } from '../types';
import { createOptionLaunchpad } from './constants';

export function* launchpadFetchSaga(action: LaunchpadFetch) {
    try {
        const selectLanguage = action.payload || 'en';
        const launchpad: ILaunchpad = yield call(
            API.get(createOptionLaunchpad(getCsrfToken())),
            `/public/projects?language=${selectLanguage}`,
        );
        yield put(launchpadData(launchpad));
    } catch (error) {
        yield put(
            launchpadError({
                code: 500,
                message: ['server.error'],
            }),
        );
    }
}
