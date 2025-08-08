export interface CompetitionAwardEarn {
	id: string
	competitionId: string
	memberId: string
	rank: string
	prize: string
	isSent: string
	createdAt: string
	updatedAt: string
	awardCurrency: string
}

export interface CompetitionAwardEarnState {
	payload: CompetitionAwardEarn[];
	loading: boolean;
}
