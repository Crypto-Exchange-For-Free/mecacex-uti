import { RootState } from '../../../index';

export const selectPaypalDepositData = (state: RootState) => state.plugins.paypal.createDeposit.payload;
export const selectPaypalLatestDepositData = (state: RootState) => state.plugins.paypal.latestDeposit.payload;
export const selectPaypalLatestDepositLoading = (state: RootState) => state.plugins.paypal.latestDeposit.loading;
export const selectPaypalDepositHistoryData = (state: RootState) => state.plugins.paypal.depositHistory.payload;
export const selectPaypalWithdrawHistoryData = (state: RootState) => state.plugins.paypal.withdrawHistory.payload;
