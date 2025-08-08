import { put, call } from 'redux-saga/effects';
import { API, RequestOptions } from 'api';
import { getCsrfToken } from 'helpers';
import { competitionAwardEarnError, FetchCompetitionAwardEarn, setCompetitionAwardEarnData } from '../actions';
const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'competition', headers: { 'X-CSRF-Token': csrfToken } };
};

export function* competitionAwardEarnSaga(action: FetchCompetitionAwardEarn) {
	try {
		const awards = yield call(API.get(createOptions(getCsrfToken())), `/private/user`);
		yield put(setCompetitionAwardEarnData(awards.data));
	} catch (error) {
		yield put(competitionAwardEarnError());
	}
}
