import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { launchpadDetailFetch } from 'modules/plugins/launchpad';
import { selectCurrentLanguage } from 'modules/public/i18n/selectors';

export const useFetchDetailLaunchpad = (projectId: string) => {
    const dispatch = useDispatch();
    const language = useSelector(selectCurrentLanguage);

    React.useEffect(() => {
        dispatch(
            launchpadDetailFetch({
                projectId: projectId,
                language: language,
            }),
        );
    }, [projectId, language]);
};
