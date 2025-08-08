import { CHANGE_LANGUAGE } from './constants';
import { LanguageState } from './reducer';

export interface ChangeLanguageAction {
	type: string;
	payload: LanguageState['lang'];
}
export const changeLanguage = (payload: LanguageState['lang']): ChangeLanguageAction => ({
	type: CHANGE_LANGUAGE,
	payload,
});
