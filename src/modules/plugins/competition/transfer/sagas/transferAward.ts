import { put, call } from 'redux-saga/effects';
import { API, RequestOptions } from 'api';
import { getCsrfToken } from 'helpers';
import { competitionTransferAwardData, FetchCompetitionTransferAward, fetchCompetitionTransferAwardHistory } from '../actions';
const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'competition', headers: { 'X-CSRF-Token': csrfToken } };
};

export function* competitiontransferAward(action: FetchCompetitionTransferAward) {
	try {
		yield call(API.post(createOptions(getCsrfToken())), `/private/transfer/${action.payload}`);
		yield put(fetchCompetitionTransferAwardHistory());
		yield put(competitionTransferAwardData());
	} catch (error) {
		yield put(competitionTransferAwardData());
	}
}
