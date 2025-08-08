import { API } from 'api';
import { getCsrfToken } from 'helpers/getCsrfToken';
import { call, put } from 'redux-saga/effects';
import { referralRanksData, ReferralRanksFetch } from '../actions';
import { createOptionReferral } from '../configs/opinionApi';

export function* referralRankFetchSaga(action: ReferralRanksFetch) {
  try {
    const ranks = yield call(
      API.get(createOptionReferral(getCsrfToken())),
      `/public/top-trade-ranks`,
    );
    yield put(referralRanksData(ranks?.data));
  } catch (error) {
    console.log('err', error);
  }
}
