export interface RankingResult {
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

export interface RankingResultCompetitionState {
	payload: RankingResult[];
	loading: boolean;
}
