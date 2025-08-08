import { put, call } from 'redux-saga/effects';
import { API, RequestOptions } from 'api';
import { getCsrfToken } from 'helpers';
import { catchErrorRankingResultCompetition, FetchRankingResultCompetition, getDataRankingResultCompetition } from '..';
const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'competition', headers: { 'X-CSRF-Token': csrfToken } };
};

export function* competitionRankingResultSaga(action: FetchRankingResultCompetition) {
	try {
		const { competition_id } = action.payload;
		const rankingCompetition = yield call(
			API.get(createOptions(getCsrfToken())),
			`/public/ranking/${competition_id}`,
		);
		yield put(getDataRankingResultCompetition(rankingCompetition.data, false));
	} catch (error: any) {
		yield put(catchErrorRankingResultCompetition(error));
	}
}
