import produce from 'immer';
import {
    LAUNCHPAD_FETCH,
    LAUNCHPAD_DATA,
    LAUNCHPAD_ERROR,
    LAUNCHPAD_DETAIL_FETCH,
    LAUNCHPAD_DETAIL_DATA,
    LAUNCHPAD_DETAIL_ERROR,
    LAUNCHPAD_ESTIMATE_BONUS_FETCH,
    LAUNCHPAD_ESTIMATE_BONUS_DATA,
    LAUNCHPAD_ESTIMATE_BONUS_ERROR,
    UPDATE_ESTIMATE_BONUS_FORM,
    LAUNCHPAD_PAYMENT_POST,
    LAUNCHPAD_PAYMENT_DATA,
    LAUNCHPAD_PAYMENT_ERROR,
    LAUNCHPAD_PAYMENT_RESET,
    LAUNCHPAD_HISTORY_FETCH,
    LAUNCHPAD_HISTORY_DATA,
    LAUNCHPAD_HISTORY_ERROR,
    SHOW_MODAL,
    HIDE_MODAL,
    SET_MODAL_VIEW,
    SET_MODAL_TYPE,
    RESET_ESTIMATE_BONUS,
} from './constants';
import { LaunchpadActions } from './actions';

import { CommonError } from '../../../modules/types';
import {
    IEstimateBonus,
    IFormBonus,
    IHistory,
    ILaunchpad,
    IPayment,
    IProject,
    LaunchpadModalState,
    PaymentProcessFactory,
} from './types';

export interface LaunchpadState {
    data: ILaunchpad | null;
    loading: boolean;
    error?: CommonError;
}

export const initialLaunchpadState: LaunchpadState = {
    data: null,
    loading: false,
    error: undefined,
};

export const launchpadReducer = (
    state = initialLaunchpadState,
    action: LaunchpadActions,
): LaunchpadState =>
    produce(state, draft => {
        switch (action.type) {
            case LAUNCHPAD_FETCH:
                draft.loading = true;
                break;
            case LAUNCHPAD_DATA:
                draft.loading = false;
                draft.data = action.payload;
                break;
            case LAUNCHPAD_ERROR:
                draft.loading = false;
                draft.error = action.error;
                break;
            default:
                break;
        }
    });

export interface LaunchpadDetailState {
    data: IProject | null;
    loading: boolean;
    error?: CommonError;
}

export const initialLaunchpadDetailState: LaunchpadDetailState = {
    data: null,
    loading: false,
    error: undefined,
};

export const launchpadDetailReducer = (
    state = initialLaunchpadDetailState,
    action: LaunchpadActions,
): LaunchpadDetailState =>
    produce(state, draft => {
        switch (action.type) {
            case LAUNCHPAD_DETAIL_FETCH:
                draft.loading = true;
                break;
            case LAUNCHPAD_DETAIL_DATA:
                draft.loading = false;
                draft.data = action.payload;
                break;
            case LAUNCHPAD_DETAIL_ERROR:
                draft.loading = false;
                draft.error = action.error;
                break;
            default:
                break;
        }
    });

export interface LaunchpadEstimateBonusState {
    data: IEstimateBonus | null;
    form: IFormBonus;
    error?: CommonError;
    loading: boolean;
}

export const initialLaunchpadEstimateBonusState: LaunchpadEstimateBonusState = {
    data: null,
    form: {
        projectId: '',
        paymentMethodId: '',
        amount: null,
    },
    error: undefined,
    loading: false,
};

export const launchpadEstimateBonusReducer = (
    state = initialLaunchpadEstimateBonusState,
    action: LaunchpadActions,
): LaunchpadEstimateBonusState =>
    produce(state, draft => {
        switch (action.type) {
            case LAUNCHPAD_ESTIMATE_BONUS_FETCH:
                draft.loading = true;
                draft.error = undefined;
                break;
            case LAUNCHPAD_ESTIMATE_BONUS_DATA:
                draft.loading = false;
                draft.data = action.payload;
                break;
            case LAUNCHPAD_ESTIMATE_BONUS_ERROR:
                draft.loading = false;
                draft.error = action.error;
                break;
            case UPDATE_ESTIMATE_BONUS_FORM:
                Object.keys(action.payload).forEach(key => {
                    if (key in draft.form) {
                        draft.form[key] = action.payload[key];
                    }
                });
                break;
            case RESET_ESTIMATE_BONUS:
                draft.loading = false;
                draft.error = undefined;
                draft.data = null;
                draft.form.amount = null;
                break;
            default:
                break;
        }
    });

export interface LaunchpadPaymentState {
    data: IPayment | null;
    modal: LaunchpadModalState;
    loading: boolean;
    error?: CommonError;
}

export const initialLaunchpadPaymentState: LaunchpadPaymentState = {
    data: null,
    modal: {
        hiden: false,
        view: PaymentProcessFactory.Confirm,
        type: 'info',
    },
    loading: false,
    error: undefined,
};

export const launchpadPaymentReducer = (
    state = initialLaunchpadPaymentState,
    action: LaunchpadActions,
): LaunchpadPaymentState =>
    produce(state, draft => {
        switch (action.type) {
            case LAUNCHPAD_PAYMENT_POST:
                draft.loading = true;
                draft.error = undefined;
                break;
            case LAUNCHPAD_PAYMENT_DATA:
                draft.loading = false;
                draft.data = action.payload;
                break;
            case LAUNCHPAD_PAYMENT_ERROR:
                draft.loading = false;
                draft.error = action.error;
                break;
            case LAUNCHPAD_PAYMENT_RESET:
                draft.error = undefined;
                draft.data = null;
                break;
            case SHOW_MODAL:
                draft.modal.hiden = true;
                break;
            case HIDE_MODAL:
                draft.modal.hiden = false;
                break;
            case SET_MODAL_VIEW:
                draft.modal.view = action.payload;
                break;
            case SET_MODAL_TYPE:
                draft.modal.type = action.payload;
                break;
            default:
                break;
        }
    });

export interface LaunchpadHistoryState {
    data: IHistory[];
    loading: boolean;
    error?: CommonError;
}

export const initialLaunchpadHistoryState: LaunchpadHistoryState = {
    data: [],
    loading: false,
    error: undefined,
};

export const launchpadHistoryReducer = (
    state = initialLaunchpadHistoryState,
    action: LaunchpadActions,
): LaunchpadHistoryState =>
    produce(state, draft => {
        switch (action.type) {
            case LAUNCHPAD_HISTORY_FETCH:
                draft.loading = true;
                draft.error = undefined;
                break;
            case LAUNCHPAD_HISTORY_DATA:
                draft.loading = false;
                draft.data = action.payload;
                break;
            case LAUNCHPAD_HISTORY_ERROR:
                draft.loading = false;
                draft.error = action.error;
                break;
            default:
                break;
        }
    });
