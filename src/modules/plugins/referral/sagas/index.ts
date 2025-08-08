import { takeLatest } from 'redux-saga/effects';
import {
  REFERRAL_NEW_DASHBOARD_FETCH,
  REFERRAL_NEW_RANKS_FETCH
} from '../constants';
import { referralDashboardSaga } from './referralDashboardSaga';
import { referralRankFetchSaga } from './referralRankFetchSaga';

export function* rootReferralNewSaga() {
  yield takeLatest(REFERRAL_NEW_RANKS_FETCH, referralRankFetchSaga);
  yield takeLatest(REFERRAL_NEW_DASHBOARD_FETCH, referralDashboardSaga);
}
