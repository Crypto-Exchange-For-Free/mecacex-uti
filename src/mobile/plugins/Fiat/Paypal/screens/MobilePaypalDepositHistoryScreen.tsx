import * as React from 'react';
import { useIntl } from 'react-intl';
import { useSelector } from 'react-redux';
import { localeDate } from '../../../../../helpers';
import { reduce } from 'lodash';
import { selectPaypalDepositHistoryData } from 'modules/plugins/fiat/paypal';
import { PaypalHistoryTable } from '../containers/HistoryTable';

interface MobilePaypalDepositHistoryScreenProps {
	currency_id: string;
}
export const MobilePaypalDepositHistoryScreen: React.FC<MobilePaypalDepositHistoryScreenProps> = (
	props: MobilePaypalDepositHistoryScreenProps,
) => {
	const intl = useIntl();

	// props

	// selector
	const fiatDepositHistories = useSelector(selectPaypalDepositHistoryData);

	const formatTxState = (status: 0 | 1 | 2 | 3) => {
		const process = require('../../../../../assets/status/wait.svg').default;
		const fail = require('../../../../../assets/status/fail.svg').default;
		const success = require('../../../../../assets/status/success.svg').default;
		switch (status) {
			case 0:
				return <img src={process} alt="" />;
			case 1:
				return <img src={process} alt="" />;
			case 2:
				return <img src={success} alt="" />;
			case 3:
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
				Header: 'Paypal Transaction ID',
				accessor: 'paypalTransactionId',
			},
			{
				Header: intl.formatMessage({ id: `page.body.history.deposit.header.amount` }),
				accessor: 'amount',
			},
			{
				Header: 'Deposit Fee',
				accessor: 'depositFee',
			},
			{
				Header: intl.formatMessage({ id: `page.body.history.deposit.header.status` }),
				accessor: 'status',
			},
		];
	}, [intl]);

	const fiatDepositHistoriesData = reduce(
		fiatDepositHistories,
		(result: {}[], value, key) => {
			result.push({
				date: localeDate(value.createdAt, 'fullDate'),
				status: formatTxState(value.status),
				amount: value.amount,
				depositFee: value.depositFee,
				paypalTransactionId: value.paypalTransactionId ?? 'No Value Set',
			});
			return result;
		},
		[],
	);

	return (
		<div className="mt-4 mx-3">
			<PaypalHistoryTable columns={columns} data={fiatDepositHistoriesData} />
		</div>
	);
};
