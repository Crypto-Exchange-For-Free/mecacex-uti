import {
  REFERRAL_NEW_DASHBOARD_DATA,
  REFERRAL_NEW_DASHBOARD_FETCH,
  REFERRAL_NEW_RANKS_DATA,
  REFERRAL_NEW_RANKS_FETCH
} from './constants';
import { Dashboard, Rank } from './types';

export interface ReferralRanksFetch {
  type: typeof REFERRAL_NEW_RANKS_FETCH;
}

export interface ReferralRanksData {
  type: typeof REFERRAL_NEW_RANKS_DATA;
  payload: Rank[];
}

export interface ReferralDashboardFetch {
  type: typeof REFERRAL_NEW_DASHBOARD_FETCH;
}

export interface ReferralDashboardData {
  type: typeof REFERRAL_NEW_DASHBOARD_DATA;
  payload: Dashboard;
}

export type ReferralNewActions =
  | ReferralRanksFetch
  | ReferralRanksData
  | ReferralDashboardFetch
  | ReferralDashboardData;

export const referralRanksFetch = (): ReferralRanksFetch => ({
  type: REFERRAL_NEW_RANKS_FETCH,
});

export const referralRanksData = (payload: Rank[]): ReferralRanksData => ({
  type: REFERRAL_NEW_RANKS_DATA,
  payload,
});

export const referralDashboardFetch = (): ReferralDashboardFetch => ({
  type: REFERRAL_NEW_DASHBOARD_FETCH,
});

export const referralDashboardData = (payload: Dashboard): ReferralDashboardData => ({
  type: REFERRAL_NEW_DASHBOARD_DATA,
  payload,
});
