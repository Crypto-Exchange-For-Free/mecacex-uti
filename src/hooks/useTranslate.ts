import { MessageDescriptor, useIntl } from 'react-intl';
import { PrimitiveType } from 'intl-messageformat';
import { KeyLanguage, languageMap } from 'translations';

type Params1 = [KeyLanguage, Record<string, PrimitiveType>];
type Params2 = [MessageDescriptor, undefined | Record<string, PrimitiveType>];
export const useTranslate = () => {
    const intl = useIntl();

    const translate = (
        id: KeyLanguage | MessageDescriptor,
        values?: Record<string, PrimitiveType>,
    ) => {
        let key: KeyLanguage = '';
        let value = '';
        if (typeof id === 'string') {
            key = id;
            value = intl.formatMessage({ id }, values);
        } else {
            value = intl.formatMessage(id, values);
            key = (id.id as unknown) as KeyLanguage;
        }
        if (value === key) {
            return languageMap.en[key];
        }
        return value;
    };
    return translate;
};
