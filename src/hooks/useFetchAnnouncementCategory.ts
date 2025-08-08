import React from 'react';
import { fetchAnnouncementsCategory } from 'modules/plugins/Announcements/actions';
import { useDispatch } from 'react-redux';

interface FetchAnnouncementDetailProps {
	category: string;
}

export const useFetchAnnouncementCategory = ({ category }: FetchAnnouncementDetailProps) => {
	const dispatch = useDispatch();
	
	React.useEffect(() => {
		dispatch(fetchAnnouncementsCategory({
			category: category,
		}));
	}, [category]);
};
