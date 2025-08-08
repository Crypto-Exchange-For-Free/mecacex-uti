import React from 'react';
import { useDispatch } from 'react-redux';
import { fetchAnnouncements } from 'modules/plugins/Announcements/actions';

export const useFetchAnnouncements = () => {
	const dispatch = useDispatch();

	React.useEffect(() => {
		dispatch(fetchAnnouncements());
	}, []);
};
