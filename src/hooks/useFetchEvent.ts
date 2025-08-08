import * as React from 'react';
import { useDispatch } from 'react-redux';
import { eventFetch } from 'modules/plugins/info/events';

export const useFetchEvents = () => {
    const dispatch = useDispatch();

    React.useEffect(() => {
        dispatch(eventFetch());
    }, []);
};
