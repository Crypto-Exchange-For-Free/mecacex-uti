import { takeLatest } from 'redux-saga/effects';
import { COMPETITION_RANKING_RESULT_FETCH } from '../constants';

import { competitionRankingResultSaga } from './rankingCompetitionSaga';

export function* rootCompetitionRankingResultSaga() {
	yield takeLatest(COMPETITION_RANKING_RESULT_FETCH, competitionRankingResultSaga);
}
