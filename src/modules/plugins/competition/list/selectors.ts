import { NewCompetition, RootState } from '../../../index';

export const selectCompetitionList = (state: RootState): NewCompetition[] => state.plugins.competition.competitionList.payload;
export const selectCompetitionListLoading = (state: RootState): boolean=> state.plugins.competition.competitionList.loading;
