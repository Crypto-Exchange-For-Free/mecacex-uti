import { ModalType } from 'components';
import React from 'react';
import { ModalAction } from './actions';
import * as constants from './constants';

//TODO: DEFINE FUNCTION EXAMPLE: ONCLICK, ONCHANGE, ONSUBMIT, ETC. IF HAVE
export interface BaseModalState {
    show: boolean;
    titleModal: string;
    type: ModalType;
}

// Interface for modals with body content
export interface ModalStateHaveBodyContent extends BaseModalState {
    bodyContent: React.ReactNode;
    message?: undefined; // Use undefined instead of never
}

// Interface for modals with message
export interface ModalStateHaveMessage extends BaseModalState {
    message: string;
    bodyContent?: undefined; // Use undefined instead of never
}

export type ModalState = ModalStateHaveBodyContent | ModalStateHaveMessage;

// Initial state with message type
export const initialModalState: ModalStateHaveMessage = {
    show: false,
    titleModal: '',
    type: 'default',
    message: '',
    bodyContent: undefined,
};

export const modalReducer = (state = initialModalState, action: ModalAction) => {
    switch (action.type) {
        case constants.MODAL_PUSH:
            return {
                ...state,
                show: true,
                titleModal: action.payload.titleModal,
                type: action.payload.type,
                message: action.payload.message,
            };
        case constants.MODAL_DATA:
            return {
                ...state,
                ...action.payload,
            };
        case constants.MODAL_DELETE:
            return {
                ...state,
                show: false,
                titleModal: '',
                message: '',
                type: 'default',
            };
        default:
            return state;
    }
};
