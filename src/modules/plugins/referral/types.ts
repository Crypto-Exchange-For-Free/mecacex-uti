type status = 'waiting' | 'finished';

export interface Friend {
  id: string;
  email: string;
  uid: string;
  date: string;
}

export interface Commission {
  currency_icon: string;
  currency_id: string;
  date: string;
  id: string;
  referral_email: string;
  referral_uid: string;
  total: number;
  usd_value: string;
  status: status;
}

export interface Rank {
  top: number;
  uid: string;
  total_trade_amount: string;
  reward: string;
  currency_icon: string;
  currency_alt: string;
  distribute_date: string;
}

export interface Reward {
  id: string;
  top: number;
  reward_amount: string;
  currency_id: string;
  season: string;
  date: string;
  status: status;
}

export interface Dashboard {
  referral_history: Friend[];
  referral_count: number;
  commissions: Commission[];
  today_commissions: Commission[];
  estimated_earnings: string;
  traded_referral_count: number;
  cached: true;
  query: {
    month: number;
    year: number;
  };
  rank: {
    total: number;
	current: number;
  };
  reward_histories: Reward[];
}
