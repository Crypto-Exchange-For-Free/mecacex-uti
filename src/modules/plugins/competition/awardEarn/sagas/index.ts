import { takeLatest } from 'redux-saga/effects';
import { COMPETITION_AWARDS_EARN_FETCH } from '../constants';
import { competitionAwardEarnSaga } from './competitionAwardsEarn';

export function* rootCompetitionAwardEarnSaga() {
	yield takeLatest(COMPETITION_AWARDS_EARN_FETCH, competitionAwardEarnSaga);
}
