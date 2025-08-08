import { takeLatest } from 'redux-saga/effects';
import { COMPETITION_AWARDS_TRANSFER_FETCH, COMPETITION_AWARDS_TRANSFER_HISTORY_FETCH } from '../constant';
import { competitiontransferAward } from './transferAward';
import { competitiontransferAwardHistory } from './transferHistory';

export function* rootCompetitionAwardTransferSaga() {
	yield takeLatest(COMPETITION_AWARDS_TRANSFER_FETCH, competitiontransferAward);
	yield takeLatest(COMPETITION_AWARDS_TRANSFER_HISTORY_FETCH, competitiontransferAwardHistory);
}
