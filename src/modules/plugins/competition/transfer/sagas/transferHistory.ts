import { put, call } from 'redux-saga/effects';
import { API, RequestOptions } from 'api';
import { getCsrfToken } from 'helpers';
import { competitionTransferAwardHistoryData, competitionTransferAwardHistoryError, FetchCompetitionTransferAwardHistory } from '../actions';


const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'competition', headers: { 'X-CSRF-Token': csrfToken } };
};
export function* competitiontransferAwardHistory(action: FetchCompetitionTransferAwardHistory) {
    try {
        const history = yield call(API.get(createOptions(getCsrfToken())), `/private/history/transfer`);
        yield put(competitionTransferAwardHistoryData(history.data.histories));
    } catch (error) {
        yield put(competitionTransferAwardHistoryError());
    }
}