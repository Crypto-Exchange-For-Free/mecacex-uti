import { COMPETITION_AWARDS_EARN_DATA, COMPETITION_AWARDS_EARN_ERROR, COMPETITION_AWARDS_EARN_FETCH } from './constants';
import { CompetitionAwardEarn } from './types';

// Action: Gửi yêu cầu fetch
export interface FetchCompetitionAwardEarn {
	type: typeof COMPETITION_AWARDS_EARN_FETCH;
}

// Action: Nhận data sau khi fetch thành công
export interface FetchCompetitionAwardEarnData {
	type: typeof COMPETITION_AWARDS_EARN_DATA;
	payload: CompetitionAwardEarn[];
}

export interface CompetitionAwardEarnError {
	type: typeof COMPETITION_AWARDS_EARN_ERROR;
}


// Union type cho reducer
export type CompetitionAwardEarnActions = FetchCompetitionAwardEarn | FetchCompetitionAwardEarnData | CompetitionAwardEarnError;

// Action creator: Gửi yêu cầu fetch
export const fetchCompetitionAwardEarn = (): FetchCompetitionAwardEarn => ({
	type: COMPETITION_AWARDS_EARN_FETCH,
});

export const competitionAwardEarnError = (): CompetitionAwardEarnError => ({
	type: COMPETITION_AWARDS_EARN_ERROR,
});


// Action creator: Set data sau khi fetch thành công
export const setCompetitionAwardEarnData = (
	payload: CompetitionAwardEarn[],
): FetchCompetitionAwardEarnData => ({
	type: COMPETITION_AWARDS_EARN_DATA,
	payload,
});
