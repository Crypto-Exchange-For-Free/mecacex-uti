export interface RankingCompetition {
	id: string;
	competitionId: string;
	uid: string;
	email: string;
	memberId: number;
	rank: number;
	volume: string;
	createdAt: string;
	updatedAt: string;
}

export interface RankingCompetitionState {
	payload: RankingCompetition;
	loading: boolean;
}
