import React from 'react';
import { useTranslate } from './useTranslate';
import { nationalities } from 'translations/nationalities';
import { KeyLanguage } from 'translations';

const useGetNationalities = () => {
    const translate = useTranslate();
    const countries = React.useMemo(() => {
        return nationalities?.map(name => {
            const nationality = translate(name as KeyLanguage);
            return nationality;
        });
    }, [nationalities]);
    return countries;
};

export default useGetNationalities;
