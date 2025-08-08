import { RootState } from '../../../index';
import { CompetitionAwardTransferState } from './reducer';


export const selectCompetitionAwardTransfer = (state: RootState): CompetitionAwardTransferState => state.plugins.competition.competitionAwardTransfer;
