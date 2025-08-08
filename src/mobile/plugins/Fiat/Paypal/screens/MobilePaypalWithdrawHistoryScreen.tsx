import * as React from 'react';
import { useIntl } from 'react-intl';
import { useSelector } from 'react-redux';
import { localeDate } from '../../../../../helpers';
import { selectPaypalWithdrawHistoryData } from 'modules/plugins/fiat/paypal';
import _map from 'lodash/map';
import _toNumber from 'lodash/toNumber';
import { PaypalHistoryTable } from '../containers/HistoryTable';

interface MobilePaypalWithdrawHistoryScreenProps {
	currency_id: string;
}

export const MobilePaypalWithdrawHistoryScreen: React.FC<MobilePaypalWithdrawHistoryScreenProps> = (
	props: MobilePaypalWithdrawHistoryScreenProps,
) => {
	const intl = useIntl();

	// props

	// selector
	const paypalWithdrawHistories = useSelector(selectPaypalWithdrawHistoryData);

	const formatTxState = (status: number) => {
		const process = require('../../../../../assets/status/wait.svg').default;
		const fail = require('../../../../../assets/status/fail.svg').default;
		const success = require('../../../../../assets/status/success.svg').default;
		switch (status) {
			case 0:
				return <img src={process} alt="" />;
			case 1:
				return <img src={success} alt="" />;
			case 2:
				return <img src={fail} alt="" />;
			default:
				return;
		}
	};

	const columns = React.useMemo(() => {
		return [
			{
				Header: intl.formatMessage({ id: `page.body.history.deposit.header.date` }),
				accessor: 'date',
			},
			{
				Header: intl.formatMessage({ id: `page.body.history.withdraw.header.amount` }),
				accessor: 'amount',
			},
			{
				Header: intl.formatMessage({ id: `page.body.history.withdraw.header.fee` }),
				accessor: 'fee',
			},
			{
				Header: intl.formatMessage({ id: `page.body.history.deposit.header.email` }),
				accessor: 'email',
			},

			{
				Header: intl.formatMessage({ id: `page.body.history.deposit.header.status` }),
				accessor: 'state',
			},
		];
	}, [intl]);

	const paypalWithdrawHistoriesData = _map(paypalWithdrawHistories, history => ({
		...history,
		date: localeDate(history.createdAt, 'fullDate'),
		amount: _toNumber(history.amount),
		txid: (
			<a rel="noopener noreferrer" target="_blank" href={history.txid}>
				{history.txid ?? 'N/A'}
			</a>
		),
		fee: _toNumber(history.fee),
		type: 'FIAT',
		state: formatTxState(_toNumber(history.aasmState)),
	}));

	return (
		<div className="mt-4 mx-3">
			<PaypalHistoryTable columns={columns} data={paypalWithdrawHistoriesData} />
		</div>
	);
};
