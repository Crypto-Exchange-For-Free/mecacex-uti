import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { launchpadFetch } from 'modules/plugins/launchpad';
import { selectCurrentLanguage } from 'modules/public/i18n/selectors';

export const useFetchLaunchpad = () => {
    const dispatch = useDispatch();
    const language = useSelector(selectCurrentLanguage);

    React.useEffect(() => {
        dispatch(launchpadFetch(language));
    }, [language]);
};
