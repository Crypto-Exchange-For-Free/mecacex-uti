import { RootState } from '../../index';

export const selectReferralFriendsList = (state: RootState) =>
  state.plugins.referralNew.dashboard.data?.referral_history;
export const selectReferralFriendsLoading = (state: RootState) =>
  state.plugins.referralNew.dashboard.loading;

export const selectReferralCommisionList = (state: RootState) =>
  state.plugins.referralNew.dashboard.data?.commissions;
export const selectReferralCommisionLoading = (state: RootState) =>
  state.plugins.referralNew.dashboard.loading;


export const selectReferralCommisionTodayList = (state: RootState) =>
  state.plugins.referralNew.dashboard.data?.today_commissions;
export const selectReferralCommisionTodayLoading = (state: RootState) =>
  state.plugins.referralNew.dashboard.loading;

export const selectReferralRankList = (state: RootState) => state.plugins.referralNew.rank.data;
export const selectReferralRankLoading = (state: RootState) =>
  state.plugins.referralNew.rank.loading;

export const selectReferralDashborad = (state: RootState) => state.plugins.referralNew.dashboard;
export const selectReferralDashboradLoading = (state: RootState) =>
  state.plugins.referralNew.rank.loading;

export const selectReferralReward = (state: RootState) => state.plugins.referralNew.dashboard.data?.reward_histories;
export const selectReferralRewardLoading = (state: RootState) =>
  state.plugins.referralNew.rank.loading;
