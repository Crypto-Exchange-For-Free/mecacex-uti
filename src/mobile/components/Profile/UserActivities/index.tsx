import React, { useCallback, useMemo, useState } from 'react';
import { getUserAgentBrowserAndDevice } from 'helpers';
import formatDateAndTime from 'helpers/formatDateAndTime';
import { useTranslate } from 'hooks/useTranslate';
import { UserActivityDataInterface } from 'modules';
import ReactPaginate from 'react-paginate';

interface Props {
	activities: UserActivityDataInterface[];
}

const ITEMS_PER_PAGE = 10;

const UserActivities: React.FC<Props> = ({ activities }) => {
	const translate = useTranslate();
	const [pageIndex, setPageIndex] = useState(0);

	const formattedActivities = useMemo(
		() =>
			activities.map(activity => ({
				...activity,
				browserName: getUserAgentBrowserAndDevice(activity.user_agent as string).browserName,
				formattedDate: formatDateAndTime(activity.created_at),
			})),
		[activities]
	);

	const paginatedActivities = useMemo(
		() =>
			formattedActivities.slice(
				pageIndex * ITEMS_PER_PAGE,
				(pageIndex + 1) * ITEMS_PER_PAGE
			),
		[formattedActivities, pageIndex]
	);

	const renderRowTable = useCallback(
		(activity: UserActivityDataInterface & { browserName: string; formattedDate: string }) => (
			<div className="pg-mobile-profile-screen_activities__row">
				<div className="pg-mobile-profile-screen_activities__row-top">
					<div>
						<span>{activity.browserName}</span>
						<span>{activity.formattedDate}</span>
					</div>
					<span className="result">{activity.result}</span>
				</div>
				<div className="pg-mobile-profile-screen_activities__row-bottom">
					<div>
						<span>{translate('page.profile.activity.table.header.action')}</span>
						<span>{activity.action}</span>
					</div>
					<div>
						<span>{translate('page.profile.activity.table.header.ip')}</span>
						<span>{activity.user_ip}</span>
					</div>
				</div>
			</div>
		),
		[translate]
	);

	const handlePageClick = (selectedItem: { selected: number }) => {
		setPageIndex(selectedItem.selected);
	};

	return (
		<div className="pg-mobile-profile-screen_activities">
			<div className="pg-mobile-profile-screen_activities__heading">
				<span>{translate('page.body.profile.header.accountActivity')}</span>
			</div>
			<div>{paginatedActivities.map(renderRowTable)}</div>
			<ReactPaginate
				previousLabel={'<'}
				nextLabel={'>'}
				breakLabel={'...'}
				breakClassName={'break-me'}
				pageCount={Math.ceil(formattedActivities.length / ITEMS_PER_PAGE)}
				marginPagesDisplayed={2}
				pageRangeDisplayed={5}
				onPageChange={handlePageClick}
				containerClassName={'mobile-transactions-screen__pagination'}
				activeClassName={'active'}
				forcePage={pageIndex}
			/>
		</div>
	);
};

export default React.memo(UserActivities);
