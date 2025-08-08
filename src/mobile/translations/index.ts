import { en } from './en';
//import { ru } from './ru';
import { ko } from './ko';
import { zh } from './zh';

export type LangType = typeof en;

export const mobileTranslations = {
	default: en,
	en,
	ko,
	zh,
};
