import { RootState } from 'modules';

export const selectPopupData = (state: RootState) => state.plugins.popup.list.data;
export const selectPopupLoading = (state: RootState) => state.plugins.popup.list.loading;
export const selectPopupError = (state: RootState) => state.plugins.popup.list.error;
