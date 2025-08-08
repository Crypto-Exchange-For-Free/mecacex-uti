import { RootState } from 'modules';

export const selectLaunchpadData = (state: RootState) => state.plugins.launchpad.list.data;
export const selectLaunchpadLoading = (state: RootState) => state.plugins.launchpad.list.loading;
export const selectLaunchpadError = (state: RootState) => state.plugins.launchpad.list.error;

export const selectLaunchpadDetailData = (state: RootState) => state.plugins.launchpad.detail.data;
export const selectLaunchpadDetailLoading = (state: RootState) =>
    state.plugins.launchpad.detail.loading;
export const selectLaunchpadDetailError = (state: RootState) =>
    state.plugins.launchpad.detail.error;

export const selectLaunchpadEstimateBonusDetail = (state: RootState) =>
    state.plugins.launchpad.estimate.data;
export const selectLaunchpadEstimateBonusForm = (state: RootState) =>
    state.plugins.launchpad.estimate.form;
export const selectLaunchpadEstimateBonusError = (state: RootState) =>
    state.plugins.launchpad.estimate.error;
export const selectLaunchpadEstimateBonusLoading = (state: RootState) =>
    state.plugins.launchpad.estimate.loading;

export const selectLaunchpadPaymentData = (state: RootState) =>
    state.plugins.launchpad.payment.data;
export const selectLaunchpadPaymentLoading = (state: RootState) =>
    state.plugins.launchpad.payment.loading;
export const selectLaunchpadPaymentError = (state: RootState) =>
    state.plugins.launchpad.payment.error;
export const selectLaunchpadPaymentModal = (state: RootState) =>
    state.plugins.launchpad.payment.modal;

export const selectLaunchpadHistoryData = (state: RootState) =>
    state.plugins.launchpad.history.data;
export const selectLaunchpadHistoryLoading = (state: RootState) =>
    state.plugins.launchpad.history.loading;
export const selectLaunchpadHistoryError = (state: RootState) =>
    state.plugins.launchpad.history.error;
