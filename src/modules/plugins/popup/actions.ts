import { CommonError } from 'modules/types';
import { POPUP_DATA, POPUP_ERROR, POPUP_FETCH } from './constants';
import { IPopup } from './types';
import { LanguageCode } from 'modules/public/i18n';

interface PopupFetchPayload {
	language: LanguageCode;
	location_pathname: string;
	device: string;
	role?: string;
}

export interface PopupFetch {
    type: typeof POPUP_FETCH;
    payload?: PopupFetchPayload;
}

export interface PopupData {
    type: typeof POPUP_DATA;
    payload: IPopup[];
}

export interface PopupError {
    type: typeof POPUP_ERROR;
    error: CommonError;
}

export type PopupActions = PopupFetch | PopupData | PopupError;

export const popupFetch = (payload: PopupFetchPayload): PopupFetch => ({
    type: POPUP_FETCH,
    payload,
});

export const popupData = (payload: IPopup[]): PopupData => ({
    type: POPUP_DATA,
    payload,
});

export const popupError = (error: CommonError): PopupError => ({
    type: POPUP_ERROR,
    error,
});
