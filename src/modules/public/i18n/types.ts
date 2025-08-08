import { en as enMobile } from 'mobile/translations/en';
import { LangType } from 'translations';
type LangMobile = typeof enMobile;
export type LangGlobal = LangMobile & LangType;
export type KeyLangGlobal = keyof LangGlobal;
