import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { launchpadHistoryFetch } from 'modules/plugins/launchpad/actions';
import { selectUserLoggedIn } from 'modules/user/profile/selectors';
import { selectCurrentLanguage } from 'modules/public/i18n/selectors';

const TIME_OUT = 5000;

export const useLaunchpadHistoryWorker = (id?: string) => {
    const dispatch = useDispatch();
    const isLogin = useSelector(selectUserLoggedIn);
    const language = useSelector(selectCurrentLanguage);

    useEffect(() => {
        if (!isLogin) return;

        // Initial fetch
        dispatch(launchpadHistoryFetch({ 
            id: id,
            language: language,
         }));

        // Subsequent fetches every TIME_OUT milliseconds
        const intervalId = setInterval(() => {
            dispatch(launchpadHistoryFetch({ 
                id: id,
                language: language,
             }));
        }, TIME_OUT);

        return () => {
            clearInterval(intervalId);
        };
    }, [id, isLogin]);
};
