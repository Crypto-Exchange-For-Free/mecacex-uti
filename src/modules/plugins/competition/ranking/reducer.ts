import _toNumber from 'lodash/toNumber';
import { RankingCompetitionActions } from './actions';
import { COMPETITION_RANKING_FETCH, COMPETITION_RANKING_DATA, COMPETITION_RANKING_ERROR } from './constants';
import { RankingCompetitionState } from './types';

const initialRankingCompetitionState: RankingCompetitionState = {
	payload: {
		id : "",
		competitionId : "",
		uid : "",
		email : "",
		memberId : 1,
		rank : 0,
		volume : "",
		createdAt : "",
		updatedAt : "",
	},
	loading: true,
};
export const rankingCompetitionReducer = (state = initialRankingCompetitionState, action: RankingCompetitionActions) => {
	switch (action.type) {
		case COMPETITION_RANKING_FETCH:
			return {
				...state,
				loading: true,
			};
		case COMPETITION_RANKING_DATA:
			return {
				...state,
				payload: action.payload,
				loading: false,
				error: undefined,
			};
		case COMPETITION_RANKING_ERROR:
			return {
				...state,
				loading: false,
				error: action.error,
			};
		default:
			return state;
	}
};
