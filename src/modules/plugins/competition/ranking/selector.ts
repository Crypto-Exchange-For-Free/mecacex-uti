import { RootState } from '../../../index';
import { RankingCompetition } from './types';

export const selectRankingCompetition = (state: RootState): RankingCompetition =>
	state.plugins.competition.competitionRanking.payload;
