import { CommonError } from 'modules/types';
import { COMPETITION_RANKING_RESULT_FETCH, COMPETITION_RANKING_RESULT_DATA, COMPETITION_RANKING_RESULT_ERROR } from './constants';
import { RankingResult } from './types';

export interface FetchRankingResultCompetition {
	type: typeof COMPETITION_RANKING_RESULT_FETCH;
	payload: {
		competition_id: number;
	};
}

export interface GetDataRankingResultCompetition {
	type: typeof COMPETITION_RANKING_RESULT_DATA;
	payload: RankingResult[];
	loading: boolean;
}

export interface CatchErrorRankingResultCompetition {
	type: typeof COMPETITION_RANKING_RESULT_ERROR;
	error: CommonError;
}

export type RankingCompetitionActions = FetchRankingResultCompetition | GetDataRankingResultCompetition | CatchErrorRankingResultCompetition;

export const fetchRankingResultCompetition = (payload: FetchRankingResultCompetition['payload']): FetchRankingResultCompetition => ({
	type: COMPETITION_RANKING_RESULT_FETCH,
	payload,
});
export const getDataRankingResultCompetition = (
	payload: GetDataRankingResultCompetition['payload'],
	loading: GetDataRankingResultCompetition['loading'],
) => ({
	type: COMPETITION_RANKING_RESULT_DATA,
	payload,
	loading,
});

export const catchErrorRankingResultCompetition = (error: CatchErrorRankingResultCompetition['error']) => ({
	type: COMPETITION_RANKING_RESULT_ERROR,
	error,
});
