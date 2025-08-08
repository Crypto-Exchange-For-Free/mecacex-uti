import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectCurrentLanguage } from 'modules/public/i18n/selectors';
import { popupFetch, selectPopupData } from 'modules/plugins/popup';
import { selectUserInfo } from 'modules/user/profile/selectors';
import _debounce from 'lodash/debounce';

export const usePopupFetch = () => {
    const dispatch = useDispatch();
    const language = useSelector(selectCurrentLanguage);
    const popups = useSelector(selectPopupData);
    const user = useSelector(selectUserInfo);

    useEffect(() => {
        _debounce(() => {
            dispatch(
                popupFetch({
                    language,
                    location_pathname: window?.location?.pathname,
                    device: 'web',
					...(user?.role && {
						role: user.role,
					}),
                }),
            );
        }, 1000)();
    }, [language, user?.role, window?.location?.pathname]);

    return popups;
};
