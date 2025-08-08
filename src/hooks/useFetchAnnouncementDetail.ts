import { fetchAnnouncementDetail } from 'modules/plugins/Announcements/actions';
import React from 'react';
import { useDispatch } from 'react-redux';

interface FetchAnnouncementDetailProps {
	id: string;
}

export const useFetchAnnouncementDetail = ({ id }: FetchAnnouncementDetailProps) => {
	const dispatch = useDispatch();

	React.useEffect(() => {
		dispatch(fetchAnnouncementDetail({ id }));
	}, [id]);
};
