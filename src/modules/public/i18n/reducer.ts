// import { languages } from '../../../api/config';
import { ChangeLanguageAction } from './actions';
import { CHANGE_LANGUAGE } from './constants';

export type LanguageCode = 'en' | 'ru' | 'zh' | 'ko';

export interface LanguageState {
    lang: LanguageCode;
}

const defaultLanguage = {
    code: 'ko',
};

export const currentLang = () =>
    (localStorage.getItem('lang_code') || defaultLanguage.code) as LanguageCode;

export const initialChangeLanguageState: LanguageState = {
    lang: currentLang(),
};

export const changeLanguageReducer = (
    state = initialChangeLanguageState,
    action: ChangeLanguageAction,
) => {
    switch (action.type) {
        case CHANGE_LANGUAGE:
            localStorage.setItem('lang_code', action.payload);

            return {
                lang: action.payload,
            };
        default:
            return state;
    }
};
