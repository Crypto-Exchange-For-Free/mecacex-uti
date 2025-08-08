import { en } from '../../translations/en';
//import { ru } from './ru';
//import { zh } from './zh';
import { ko } from './ko';
import { zh } from './zh';

// tslint:disable:no-submodule-imports
// import localeRu from 'react-intl/locale-data/ru';
// tslint:enable

// export const customLocaleData = ([...localeRu]);

export type LangType = typeof en;

export const customLanguageMap = {
	ko,
	zh,
};
