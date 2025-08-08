import { RootState } from '../../../index';
import { RankingResult } from './types';

export const selectRankingCompetitionResult = (state: RootState): RankingResult[] =>
	state.plugins.competition.competitionResult.payload;
