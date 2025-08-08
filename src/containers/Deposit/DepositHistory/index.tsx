import { ReactTable } from 'components';
import * as React from 'react';
import { useIntl } from 'react-intl';
import { useSelector } from 'react-redux';
import { localeDate } from 'helpers';
import { selectDepositHistory } from 'modules';
import { formatNumber } from 'helpers/formatNumber';

interface DepositHistoryProps {
	currency_id: string;
}
export const DepositHistory: React.FC<DepositHistoryProps> = (props: DepositHistoryProps) => {
	const intl = useIntl();
	const list = useSelector(selectDepositHistory);

	const formatTxState = React.useCallback((tx: string, confirmations?: number, minConfirmations?: number) => {
		const statusMapping = {
			succeed: <span className='text-success'>{intl.formatMessage({ id: 'page.body.history.deposit.content.status.succeed'})}</span>,
			failed: <span className='text-danger'>{intl.formatMessage({ id: 'page.body.history.deposit.content.status.failed'})}</span>,
			accepted: <span className='text-warning'>{intl.formatMessage({ id: 'page.body.history.deposit.content.status.succeed'})}</span>,
			collected: <span className='text-success'>{intl.formatMessage({ id: 'page.body.history.deposit.content.status.succeed'})}</span>,
			canceled: <span className='text-danger'>{intl.formatMessage({ id: 'page.body.history.deposit.content.status.canceled'})}</span>,
			rejected: <span className='text-danger'>{intl.formatMessage({ id: 'page.body.history.deposit.content.status.rejected'})}</span>,
			processing: <span className='text-warning'>{intl.formatMessage({ id: 'page.body.history.deposit.content.status.succeed'})}</span>,
			prepared: <span className='text-warning'>{intl.formatMessage({ id: 'page.body.history.deposit.content.status.succeed'})}</span>,
			fee_processing: <span className='text-warning'>{intl.formatMessage({ id: 'page.body.history.deposit.content.status.succeed'})}</span>,
			skipped: <span className='text-success'>{intl.formatMessage({ id: 'page.body.history.deposit.content.status.succeed'})}</span>,
			submitted:
				confirmations !== undefined && minConfirmations !== undefined ? (
					`${confirmations}/${minConfirmations}`
				) : (
					<span className='text-warning'>{intl.formatMessage({ id: 'page.body.history.deposit.content.status.processing'})}</span>
				),
		};

		return statusMapping[tx];
	}, []);

	const columns = React.useMemo(() => {
		return [
			{
				Header: intl.formatMessage({ id: `page.body.history.deposit.header.date` }),
				accessor: 'date',
			},
			{
				Header: intl.formatMessage({ id: `page.body.history.deposit.header.type` }),
				accessor: 'type',
			},
			{
				Header: intl.formatMessage({ id: `page.body.history.deposit.header.txid` }),
				accessor: 'txid',
			},
			{
				Header: intl.formatMessage({ id: `page.body.history.deposit.header.status` }),
				accessor: 'state',
			},
			{
				Header: intl.formatMessage({ id: `page.body.history.deposit.header.amount` }),
				accessor: 'amount',
			},
		];
	}, [intl]);

	const data = React.useMemo(
		() =>
			list.map(history => {
				return {
					...history,
					date: localeDate(history.created_at, 'fullDate'),
					status: history.state,
					amount: formatNumber(history.amount),
					txid: history.txid ? (
						<a rel="noopener noreferrer" target="_blank" href={history.blockchain_txid}>
							{history.txid}
						</a>
					) : (
						'No Value Set'
					),
					state: formatTxState(history.state),
				};
			}),
		[list],
	);

	return (
		<ReactTable columns={columns} data={data} />
	);
};
