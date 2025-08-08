import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { launchpadHistoryFetch } from 'modules/plugins/launchpad/actions';
import { selectCurrentLanguage } from 'modules/public/i18n/selectors';

export const useLaunchpadHistory = (id?: string) => {
    const dispatch = useDispatch();
    const language = useSelector(selectCurrentLanguage);

    useEffect(() => {
        dispatch(launchpadHistoryFetch({
            id: id,
            language: language,
        }));
    }, []);
};
