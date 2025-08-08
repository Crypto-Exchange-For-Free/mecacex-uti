import React from 'react';
import { StakeItem } from 'plugins/Stake/components';
import { Stake } from 'modules/plugins/staking';
import { useIntl } from 'react-intl';
import ReactPaginate from 'react-paginate';
import { EmptyData } from 'components/EmptyData';

const NUMBER_ITEM_DISPLAY = 12;

interface StakingListProps {
	stakes: Stake[];
}

const StakingList = (props: StakingListProps) => {
	const intl = useIntl();

	const { stakes } = props;

	const [paginationState, setPaginationState] = React.useState(0);

	const handlePageClick = (selectedItem: { selected: number }) => {
		setPaginationState(selectedItem.selected);
	};

	React.useEffect(() => {
		setPaginationState(0);
	}, [stakes]);

	return (
		<div className="desktop-staking-list-screen__staking-list">
			<h2>{intl.formatMessage({ id: 'page.stake.body.table.title' })}</h2>
			<table>
				<thead>
					<tr>
						<th>{intl.formatMessage({ id: 'page.stake.body.table.header.token' })}</th>
						<th>{intl.formatMessage({ id: 'page.stake.body.table.header.estAPY' })}</th>
						<th>{intl.formatMessage({ id: 'page.stake.body.table.header.durations' })}</th>
						<th>{intl.formatMessage({ id: 'page.stake.body.table.header.MSA' })}</th>
						<th className="text-center">Time</th>
						<th></th>
					</tr>
				</thead>
				{/* Render Stake Items  */}
				<tbody>
					{stakes
						.reverse()
						.slice(paginationState * NUMBER_ITEM_DISPLAY, paginationState * NUMBER_ITEM_DISPLAY + NUMBER_ITEM_DISPLAY)
						.reduce((currentValues: JSX.Element[], stake) => {
							if (stake.active) return currentValues.concat(<StakeItem key={stake.stake_id} stakeItem={stake} />);
							return currentValues;
						}, [])}
				</tbody>
			</table>
			{!stakes.length ? (
				<EmptyData />
			) : (
				<div className="w-100 d-flex flex-row justify-content-center desktop-staking-list-screen__staking-list__pagination">
					<ReactPaginate
						previousLabel={'<'}
						nextLabel={'>'}
						breakLabel={'...'}
						breakClassName={'break-me'}
						pageCount={stakes.length / NUMBER_ITEM_DISPLAY}
						marginPagesDisplayed={2}
						pageRangeDisplayed={5}
						onPageChange={handlePageClick}
						containerClassName={'pagination'}
						activeClassName={'active'}
						forcePage={paginationState}
					/>
				</div>
			)}
		</div>
	);
};

export default StakingList;
