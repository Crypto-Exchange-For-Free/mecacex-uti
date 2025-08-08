export type typeCompetition = 'trade' | 'stake' | 'deposit' | 'trade_buy';

export interface NewCompetition {
  id: string;
  currencyId: string;
  type: 'stake' | 'deposit' | 'trade';  // Union type for 'type'
  bannerUrl: string;
  totalPrize: string;  // You can adjust this type depending on how the prize is used (e.g., number or string)
  marketIds: string;
  nextUpdate: string;  // ISO 8601 string format for date
  startDate: string;  // ISO 8601 string format for date
  endDate: string;  // ISO 8601 string format for date
  limitDisplay: number;
  minValue: string;  // You could convert this to `number` or `Decimal` based on your needs
  title: string;
  description: string;
  rewardCurrencyId: string;
  updatedAt: string;  // ISO 8601 string format for date
  status: string;
}



export interface CompetitionAward {
  id: string;
  competitionId: string;
  rank: number;
  prize: string;
}

export interface CompetitionDetail {
  id: 1,
  currencyId: string
  type: string
  bannerUrl: string
  marketIds: string
  startDate: string
  endDate: string
  title: string
  description: string
  rewardCurrencyId: string
  createdAt: string
  updatedAt: string
  startUpdatedAt: string
  endUpdatedAt: string
  isUpdating: number
  isFinished: string
  totalAwards: number
  awards: CompetitionAward[]
  totalUsers: number
}

export interface NewCompetitionState {
  payload: CompetitionDetail;
  loading: boolean;
}


