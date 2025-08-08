import produce from 'immer';
import { CommonError } from 'modules/types';
import { ReferralNewActions } from './actions';
import {
    REFERRAL_NEW_DASHBOARD_DATA,
    REFERRAL_NEW_DASHBOARD_FETCH,
    REFERRAL_NEW_RANKS_DATA,
    REFERRAL_NEW_RANKS_FETCH,
} from './constants';
import { Dashboard, Rank } from './types';

// -------------Rank----------------

export interface ReferralNewRankSate {
    data: Rank[];
    loading: boolean;
    error?: CommonError;
}

export const initialReferralNewState: ReferralNewRankSate = {
    data: [],
    loading: false,
    error: undefined,
};

export const referralNewRankReducer = (
    state = initialReferralNewState,
    action: ReferralNewActions,
): ReferralNewRankSate =>
    produce(state, draft => {
        switch (action.type) {
            case REFERRAL_NEW_RANKS_FETCH:
                draft.loading = true;
                break;
            case REFERRAL_NEW_RANKS_DATA:
                draft.loading = false;
                draft.data = action.payload;
                break;
            default:
                break;
        }
    });

// -------------Dashboard----------------

export interface ReferralNewDashboardSate {
    data: Dashboard | null;
    loading: boolean;
    error?: CommonError;
}

const initialReferralNewDashboardState: ReferralNewDashboardSate = {
    data: null,
    loading: false,
    error: undefined,
};

export const referralNewDashboardReducer = (
    state = initialReferralNewDashboardState,
    action: ReferralNewActions,
): ReferralNewDashboardSate =>
    produce(state, draft => {
        switch (action.type) {
            case REFERRAL_NEW_DASHBOARD_FETCH:
                draft.loading = true;
                break;
            case REFERRAL_NEW_DASHBOARD_DATA:
                draft.loading = false;
                draft.data = action.payload;
                break;
            default:
                break;
        }
    });
