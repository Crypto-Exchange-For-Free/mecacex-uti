import { takeLatest } from 'redux-saga/effects';
import {
    LAUNCHPAD_DETAIL_FETCH,
    LAUNCHPAD_ESTIMATE_BONUS_FETCH,
    LAUNCHPAD_FETCH,
    LAUNCHPAD_HISTORY_FETCH,
    LAUNCHPAD_PAYMENT_POST,
} from '../constants';
import { launchpadFetchDetailSaga } from './launchpadFetchDetailSaga';
import { launchpadFetchSaga } from './launchpadFetchSaga';
import { launchpadFetchEstimateSaga } from './launchpadFetchEstimateSaga';
import { launchpadPurchaseTokenSaga } from './launchpadPurchaseTokenSaga';
import {
    launchpadFetchHistorySaga,
} from './launchpadHistoryFetchSaga';

export function* rootLaunchpadSaga() {
    yield takeLatest(LAUNCHPAD_FETCH, launchpadFetchSaga);
    yield takeLatest(LAUNCHPAD_DETAIL_FETCH, launchpadFetchDetailSaga);
    yield takeLatest(LAUNCHPAD_ESTIMATE_BONUS_FETCH, launchpadFetchEstimateSaga);
    yield takeLatest(LAUNCHPAD_PAYMENT_POST, launchpadPurchaseTokenSaga);
    yield takeLatest(LAUNCHPAD_HISTORY_FETCH, launchpadFetchHistorySaga);
}
