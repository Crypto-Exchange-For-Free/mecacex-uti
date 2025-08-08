import { RootState } from '../../../index';
import { CompetitionDetail } from './types';

export const selectItemCompetition = (state: RootState): CompetitionDetail => state.plugins.competition.competitionItem.payload;
export const selectItemCompetitionLoading = (state: RootState): boolean => state.plugins.competition.competitionItem.loading;
