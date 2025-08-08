import { CommonError } from 'modules/types';
import {
    HIDE_MODAL,
    LAUNCHPAD_DATA,
    LAUNCHPAD_DETAIL_DATA,
    LAUNCHPAD_DETAIL_ERROR,
    LAUNCHPAD_DETAIL_FETCH,
    LAUNCHPAD_ERROR,
    LAUNCHPAD_ESTIMATE_BONUS_DATA,
    LAUNCHPAD_ESTIMATE_BONUS_ERROR,
    LAUNCHPAD_ESTIMATE_BONUS_FETCH,
    LAUNCHPAD_FETCH,
    LAUNCHPAD_HISTORY_DATA,
    LAUNCHPAD_HISTORY_ERROR,
    LAUNCHPAD_HISTORY_FETCH,
    LAUNCHPAD_HISTORY_WORKER_FETCH,
    LAUNCHPAD_HISTORY_WORKER_STOP,
    LAUNCHPAD_PAYMENT_DATA,
    LAUNCHPAD_PAYMENT_ERROR,
    LAUNCHPAD_PAYMENT_POST,
    LAUNCHPAD_PAYMENT_RESET,
    RESET_ESTIMATE_BONUS,
    SET_MODAL_TYPE,
    SET_MODAL_VIEW,
    SHOW_MODAL,
    UPDATE_ESTIMATE_BONUS_FORM,
} from './constants';
import {
    IEstimateBonus,
    IHistory,
    ILaunchpad,
    IPayment,
    IProject,
    LaunchpadDetailFetchPayload,
    LaunchpadEstimateBonusFetchPayload,
    LaunchpadHistoryFetchPayload,
    LaunchpadPaymentFetchPayload,
    PaymentProcessFactory,
} from './types';
import { ModalType } from 'components/NewModal';
import { LanguageCode } from 'modules/public/i18n';

export interface LaunchpadFetch {
    type: typeof LAUNCHPAD_FETCH;
    payload?:LanguageCode;
}

export interface LaunchpadData {
    type: typeof LAUNCHPAD_DATA;
    payload: ILaunchpad;
}

export interface LaunchpadError {
    type: typeof LAUNCHPAD_ERROR;
    error: CommonError;
}

export interface LaunchpadDetailFetch {
    type: typeof LAUNCHPAD_DETAIL_FETCH;
    payload: LaunchpadDetailFetchPayload;
}

export interface LaunchpadDetailData {
    type: typeof LAUNCHPAD_DETAIL_DATA;
    payload: IProject;
}

export interface LaunchpadDetailError {
    type: typeof LAUNCHPAD_DETAIL_ERROR;
    error: CommonError;
}

export interface LaunchpadEstimateBonusFetch {
    type: typeof LAUNCHPAD_ESTIMATE_BONUS_FETCH;
    payload: LaunchpadEstimateBonusFetchPayload;
}

export interface LaunchpadEstimateBonusData {
    type: typeof LAUNCHPAD_ESTIMATE_BONUS_DATA;
    payload: IEstimateBonus;
}

export interface LaunchpadEstimateBonusError {
    type: typeof LAUNCHPAD_ESTIMATE_BONUS_ERROR;
    error: CommonError;
}

export interface UpdateEstimateBonusForm {
    type: typeof UPDATE_ESTIMATE_BONUS_FORM;
    payload: { [key in keyof Partial<LaunchpadEstimateBonusFetchPayload>]: any };
}

export interface ResetEstimateBonus {
    type: typeof RESET_ESTIMATE_BONUS;
}

export interface LaunchpadPaymentPost {
    type: typeof LAUNCHPAD_PAYMENT_POST;
    payload: LaunchpadPaymentFetchPayload;
}

export interface LaunchpadPaymentData {
    type: typeof LAUNCHPAD_PAYMENT_DATA;
    payload: IPayment;
}

export interface LaunchpadPaymentError {
    type: typeof LAUNCHPAD_PAYMENT_ERROR;
    error: CommonError;
}

export interface LaunchpadPaymentReset {
    type: typeof LAUNCHPAD_PAYMENT_RESET;
}

export interface LaunchpadHistoryFetch {
    type: typeof LAUNCHPAD_HISTORY_FETCH;
    payload?: LaunchpadHistoryFetchPayload;
}

export interface LaunchpadHistoryData {
    type: typeof LAUNCHPAD_HISTORY_DATA;
    payload: IHistory[];
}

export interface LaunchpadHistoryError {
    type: typeof LAUNCHPAD_HISTORY_ERROR;
    error: CommonError;
}

export interface LaunchpadHistoryWorkerFetch {
    type: typeof LAUNCHPAD_HISTORY_WORKER_FETCH;
    payload?: LaunchpadHistoryFetchPayload;
}

export interface LaunchpadHistoryWorkerStop {
    type: typeof LAUNCHPAD_HISTORY_WORKER_STOP;
}

export interface LaunchpadShowModal {
    type: typeof SHOW_MODAL;
}

export interface LaunchpadHideModal {
    type: typeof HIDE_MODAL;
}

export interface LaunchpadSetModalView {
    type: typeof SET_MODAL_VIEW;
    payload: PaymentProcessFactory;
}

export interface LaunchpadSetModalType {
    type: typeof SET_MODAL_TYPE;
    payload: ModalType;
}

export type LaunchpadActions =
    | LaunchpadFetch
    | LaunchpadData
    | LaunchpadError
    | LaunchpadDetailFetch
    | LaunchpadDetailData
    | LaunchpadDetailError
    | LaunchpadEstimateBonusFetch
    | LaunchpadEstimateBonusData
    | LaunchpadEstimateBonusError
    | UpdateEstimateBonusForm
    | LaunchpadPaymentPost
    | LaunchpadPaymentData
    | LaunchpadPaymentError
    | LaunchpadPaymentReset
    | LaunchpadHistoryFetch
    | LaunchpadHistoryData
    | LaunchpadHistoryError
    | LaunchpadShowModal
    | LaunchpadHideModal
    | LaunchpadSetModalView
    | LaunchpadSetModalType
    | ResetEstimateBonus
    | LaunchpadHistoryWorkerFetch
    | LaunchpadHistoryWorkerStop;

export const launchpadFetch = (payload:LanguageCode): LaunchpadFetch => ({
    type: LAUNCHPAD_FETCH,
    payload
});

export const launchpadData = (payload: ILaunchpad): LaunchpadData => ({
    type: LAUNCHPAD_DATA,
    payload,
});

export const launchpadError = (error: CommonError): LaunchpadError => ({
    type: LAUNCHPAD_ERROR,
    error,
});

export const launchpadDetailFetch = (
    projectId: LaunchpadDetailFetchPayload,
): LaunchpadDetailFetch => ({
    type: LAUNCHPAD_DETAIL_FETCH,
    payload: projectId,
});

export const launchpadDetailData = (payload: IProject): LaunchpadDetailData => ({
    type: LAUNCHPAD_DETAIL_DATA,
    payload,
});

export const launchpadDetailError = (error: CommonError): LaunchpadDetailError => ({
    type: LAUNCHPAD_DETAIL_ERROR,
    error,
});

export const estimateBonusFetch = (
    payload: LaunchpadEstimateBonusFetchPayload,
): LaunchpadEstimateBonusFetch => ({
    type: LAUNCHPAD_ESTIMATE_BONUS_FETCH,
    payload,
});

export const estimateBonusData = (payload: IEstimateBonus): LaunchpadEstimateBonusData => ({
    type: LAUNCHPAD_ESTIMATE_BONUS_DATA,
    payload,
});

export const estimateBonusError = (error: CommonError): LaunchpadEstimateBonusError => ({
    type: LAUNCHPAD_ESTIMATE_BONUS_ERROR,
    error,
});

export const updateEstimateBonusForm = (
    payload: { [key in keyof Partial<LaunchpadEstimateBonusFetchPayload>]: any },
): UpdateEstimateBonusForm => ({
    type: UPDATE_ESTIMATE_BONUS_FORM,
    payload,
});

export const launchpadPaymentPost = (payload: any): LaunchpadPaymentPost => ({
    type: LAUNCHPAD_PAYMENT_POST,
    payload,
});

export const launchpadPaymentData = (payload: IPayment): LaunchpadPaymentData => ({
    type: LAUNCHPAD_PAYMENT_DATA,
    payload,
});

export const launchpadPaymentError = (error: CommonError): LaunchpadPaymentError => ({
    type: LAUNCHPAD_PAYMENT_ERROR,
    error,
});

export const launchpadPaymentReset = (): LaunchpadPaymentReset => ({
    type: LAUNCHPAD_PAYMENT_RESET,
});

export const launchpadHistoryFetch = (
    payload: LaunchpadHistoryFetchPayload,
): LaunchpadHistoryFetch => ({
    type: LAUNCHPAD_HISTORY_FETCH,
    payload,
});

export const launchpadHistoryData = (payload: IHistory[]): LaunchpadHistoryData => ({
    type: LAUNCHPAD_HISTORY_DATA,
    payload,
});

export const launchpadHistoryError = (error: CommonError): LaunchpadHistoryError => ({
    type: LAUNCHPAD_HISTORY_ERROR,
    error,
});

export const showModal = (): LaunchpadShowModal => ({
    type: SHOW_MODAL,
});

export const hideModal = (): LaunchpadHideModal => ({
    type: HIDE_MODAL,
});

export const setModalView = (payload: PaymentProcessFactory): LaunchpadSetModalView => ({
    type: SET_MODAL_VIEW,
    payload,
});

export const setModalType = (payload: ModalType): LaunchpadSetModalType => ({
    type: SET_MODAL_TYPE,
    payload,
});

export const resetEstimateBonus = (): ResetEstimateBonus => ({
    type: RESET_ESTIMATE_BONUS,
});

export const launchpadHistoryWorkerFetch = (
    payload: LaunchpadHistoryFetchPayload,
): LaunchpadHistoryWorkerFetch => ({
    type: LAUNCHPAD_HISTORY_WORKER_FETCH,
    payload,
});

export const stopLaunchpadHistoryWorker = ():LaunchpadHistoryWorkerStop => ({
    type: LAUNCHPAD_HISTORY_WORKER_STOP,
});
