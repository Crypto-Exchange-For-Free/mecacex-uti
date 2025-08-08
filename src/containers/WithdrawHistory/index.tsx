import React from 'react';
import { ReactTable } from 'components';
import { useIntl } from 'react-intl';
import { useSelector } from 'react-redux';
import { formatNumber, localeDate } from '../../helpers';
import { selectWithdrawHistory } from '../../modules';

export const WithdrawHistory = React.memo(() => {
	const intl = useIntl();
	const list = useSelector(selectWithdrawHistory);

	const formatTxState = React.useCallback((tx: string, confirmations?: number, minConfirmations?: number) => {
		const statusMapping = {
			confirming: <span className='text-warning'>{intl.formatMessage({ id: 'page.body.history.withdraw.content.status.confirming' })}</span>,
			succeed: <span className='text-success'>{intl.formatMessage({ id: 'page.body.history.withdraw.content.status.succeed' })}</span>,
			failed: <span className='text-danger'>{intl.formatMessage({ id: 'page.body.history.withdraw.content.status.failed' })}</span>,
			accepted: <span className='text-info'>{intl.formatMessage({ id: 'page.body.history.withdraw.content.status.skipped' })}</span>,
			collected: <span className='text-success'>{intl.formatMessage({ id: 'page.body.history.withdraw.content.status.succeed' })}</span>,
			errored: <span className='text-danger'>{intl.formatMessage({ id: 'page.body.history.withdraw.content.status.errored' })}</span>,
			canceled: <span className='text-secondary'>{intl.formatMessage({ id: 'page.body.history.withdraw.content.status.canceled' })}</span>,
			rejected: <span className='text-danger'>{intl.formatMessage({ id: 'page.body.history.withdraw.content.status.rejected' })}</span>,
			processing: <span className='text-warning'>{intl.formatMessage({ id: 'page.body.history.withdraw.content.status.skipped' })}</span>,
			prepared: <span className='text-info'>{intl.formatMessage({ id: 'page.body.history.withdraw.content.status.skipped' })}</span>,
			fee_processing: <span className='text-warning'>{intl.formatMessage({ id: 'page.body.history.withdraw.content.status.succeed' })}</span>,
			skipped: <span className='text-secondary'>{intl.formatMessage({ id: 'page.body.history.withdraw.content.status.skipped' })}</span>,
			submitted:
				confirmations !== undefined && minConfirmations !== undefined ? (
					<span className='text-info'>{`${confirmations}/${minConfirmations}`}</span>
				) : (
					<span className='text-warning'>{intl.formatMessage({ id: 'page.body.history.withdraw.content.status.skipped' })}</span>
				),
		};

		return statusMapping[tx];
	}, []);

	const columns = React.useMemo(() => {
		return [
			{
				Header: intl.formatMessage({ id: `page.body.history.withdraw.header.date` }),
				accessor: 'date',
			},
			{
				Header: intl.formatMessage({ id: 'page.body.history.withdraw.header.typeCoin' }),
				accessor: 'type',
			},
			{
				Header: intl.formatMessage({ id: 'page.body.history.withdraw.header.txID' }),
				accessor: 'txid',
			},
			{
				Header: intl.formatMessage({ id: `page.body.history.withdraw.header.status` }),
				accessor: 'state',
			},
			{
				Header: intl.formatMessage({ id: `page.body.history.withdraw.header.amount` }),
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
		<div id="withdraw-history">
			{/* <h2>{intl.formatMessage({ id: `page.body.history.withdraw` })}</h2> */}
			<div className="react-tabs">
				<ReactTable columns={columns} data={data} />
			</div>
		</div>
	);
});
