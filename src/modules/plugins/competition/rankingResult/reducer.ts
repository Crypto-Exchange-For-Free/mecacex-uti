import _toNumber from 'lodash/toNumber';
import { RankingCompetitionActions } from './actions';
import { COMPETITION_RANKING_RESULT_FETCH, COMPETITION_RANKING_RESULT_DATA, COMPETITION_RANKING_RESULT_ERROR } from './constants';
import { RankingResultCompetitionState } from './types';

const initialRankingCompetitionState: RankingResultCompetitionState = {
	payload: [],
	loading: true,
};
export const rankingResultCompetitionReducer = (state = initialRankingCompetitionState, action: RankingCompetitionActions) => {
	switch (action.type) {
		case COMPETITION_RANKING_RESULT_FETCH:
			return {
				...state,
				loading: true,
			};
		case COMPETITION_RANKING_RESULT_DATA:
			return {
				...state,
				payload: action.payload,
				loading: false,
				error: undefined,
			};
		case COMPETITION_RANKING_RESULT_ERROR:
			return {
				...state,
				loading: false,
				error: action.error,
			};
		default:
			return state;
	}
};
