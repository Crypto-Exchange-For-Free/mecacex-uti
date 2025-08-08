import { customLanguageMap } from '../custom/translations';
import { en } from './en';
import { en as enMobile } from 'mobile/translations/en';

export type LangType = typeof en;
type LangMobile = typeof enMobile;

export type KeyLanguage = keyof (LangMobile & LangType);

export const languageMap = {
	default: en,
	en,
	...customLanguageMap,
};
