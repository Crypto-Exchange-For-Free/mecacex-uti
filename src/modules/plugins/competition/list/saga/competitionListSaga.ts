import { FetchListCompetition, listCompetitionData, listCompetitionError } from '../actions';
import { put, call } from 'redux-saga/effects';
import { API, RequestOptions } from 'api';
import { getCsrfToken } from 'helpers';
const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'competition', headers: { 'X-CSRF-Token': csrfToken } };
};

export function* CompetitionListSaga(action: FetchListCompetition) {
	try {
		const data = yield call(API.get(createOptions(getCsrfToken())), '/public/competitions');

		yield put(listCompetitionData(data.data.competitions));
	} catch (error) {
		yield put(listCompetitionError(error));
	}
}
