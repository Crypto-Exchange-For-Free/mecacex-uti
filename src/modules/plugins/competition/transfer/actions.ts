import { COMPETITION_AWARDS_TRANSFER_DATA, COMPETITION_AWARDS_TRANSFER_ERROR, COMPETITION_AWARDS_TRANSFER_FETCH, COMPETITION_AWARDS_TRANSFER_HISTORY_DATA, COMPETITION_AWARDS_TRANSFER_HISTORY_ERROR, COMPETITION_AWARDS_TRANSFER_HISTORY_FETCH } from "./constant";
import { CompetitionAwardTransferHistory } from "./types";

export interface FetchCompetitionTransferAward {
	type: typeof COMPETITION_AWARDS_TRANSFER_FETCH;
	payload: string
}

export interface FetchCompetitionTransferAwardData {
	type: typeof COMPETITION_AWARDS_TRANSFER_DATA
}

export interface CompetitionAwardTransferError {
	type: typeof COMPETITION_AWARDS_TRANSFER_ERROR;
}

export interface FetchCompetitionTransferAwardHistory {
	type: typeof COMPETITION_AWARDS_TRANSFER_HISTORY_FETCH;
}

export interface CompetitionAwardTransferHistoryError {
	type: typeof COMPETITION_AWARDS_TRANSFER_HISTORY_ERROR;
}

export interface CompetitionAwardTransferHistoryData {
	type: typeof COMPETITION_AWARDS_TRANSFER_HISTORY_DATA;
	payload: CompetitionAwardTransferHistory[];
}



export type CompetitionAwardTransferActions = FetchCompetitionTransferAward | FetchCompetitionTransferAwardData | CompetitionAwardTransferError | FetchCompetitionTransferAwardHistory | CompetitionAwardTransferHistoryError | CompetitionAwardTransferHistoryData;

export const fetchCompetitionTransferAward = (payload: string): FetchCompetitionTransferAward => ({
	type: COMPETITION_AWARDS_TRANSFER_FETCH,
	payload
});

export const competitionTransferAwardError = (): CompetitionAwardTransferError => ({
	type: COMPETITION_AWARDS_TRANSFER_ERROR,
});


export const competitionTransferAwardData = (): FetchCompetitionTransferAwardData => ({
	type: COMPETITION_AWARDS_TRANSFER_DATA,
});

export const fetchCompetitionTransferAwardHistory = (): FetchCompetitionTransferAwardHistory => ({
	type: COMPETITION_AWARDS_TRANSFER_HISTORY_FETCH,
});



export const competitionTransferAwardHistoryError = (): CompetitionAwardTransferHistoryError => ({
	type: COMPETITION_AWARDS_TRANSFER_HISTORY_ERROR,
});

export const competitionTransferAwardHistoryData = (payload: CompetitionAwardTransferHistory[]): CompetitionAwardTransferHistoryData => ({
	type: COMPETITION_AWARDS_TRANSFER_HISTORY_DATA,
	payload
});