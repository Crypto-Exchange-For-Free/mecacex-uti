import produce from 'immer';
import { POPUP_FETCH, POPUP_DATA, POPUP_ERROR } from './constants';
import { PopupActions } from './actions';

import { CommonError } from '../../../modules/types';
import { IPopup } from './types';

export interface PopupState {
    data: IPopup[];
    loading: boolean;
    error?: CommonError;
}

export const initialPopupState: PopupState = {
    data: [],
    loading: false,
    error: undefined,
};

export const popupListReducer = (state = initialPopupState, action: PopupActions): PopupState =>
    produce(state, draft => {
        switch (action.type) {
            case POPUP_FETCH:
                draft.loading = true;
                break;
            case POPUP_DATA:
                draft.loading = false;
                draft.data = action.payload;
                break;
            case POPUP_ERROR:
                draft.loading = false;
                draft.error = action.error;
                break;
            default:
                break;
        }
    });
