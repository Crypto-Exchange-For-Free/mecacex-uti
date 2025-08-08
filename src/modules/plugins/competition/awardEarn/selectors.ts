import { RootState } from '../../../index';
import { CompetitionAwardEarnState } from './types';

export const selectCompetitionAwardEarn = (state: RootState): CompetitionAwardEarnState => state.plugins.competition.competitionAwardEarn;
