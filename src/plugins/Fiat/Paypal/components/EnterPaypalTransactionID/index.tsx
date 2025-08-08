import React from 'react';
import { Currency } from 'modules';
// import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';
import _toNumber from 'lodash/toNumber';
import _toLower from 'lodash/toLower';
import _toUpper from 'lodash/toUpper';
import _find from 'lodash/find';
import { PaypalLatestDeposit, updatePaypalDepositTransactionID } from 'modules/plugins/fiat/paypal';
import { LatestSummaryTable } from '../LatestSummaryTable';

interface IEnterPaypalTransactionIDProps {
	currency?: Currency;
	latestDeposit?: PaypalLatestDeposit;
}

export const EnterPaypalTransactionID = (props: IEnterPaypalTransactionIDProps) => {
	// intl
	// const intl = useIntl();

	// props
	const { currency, latestDeposit } = props;

	// dispatch
	const dispatch = useDispatch();

	// state
	const [transactionIdState, setTransactionIdState] = React.useState('');

	const handleUpdateTransactionId = () => {
		if (transactionIdState && latestDeposit && latestDeposit.id) {
			dispatch(updatePaypalDepositTransactionID({ depositId: latestDeposit.id, paypalTransactionId: transactionIdState }));
			setTransactionIdState('');
		}
	};

	return (
		<div>
			<h3>
				<strong>Complete your order:</strong>
			</h3>
			<div className="mt-3">{LatestSummaryTable()}</div>
			<div className="alert alert-danger mt-3" role="alert" style={{ cursor: 'pointer' }}>
				❓ How to get <strong>Paypal Transaction ID</strong>
			</div>
			<div className="desktop-paypal-deposit__amount-box mt-4">
				<input
					id="text-input-input-name"
					type="text"
					placeholder="Enter paypal transaction id"
					disabled={!(currency && currency.deposit_enabled)}
					value={transactionIdState}
					onChange={e => {
						setTransactionIdState(e.target.value);
					}}
				/>
			</div>

			<div className="mt-5 d-flex justify-content-center">
				<button
					disabled={!transactionIdState || !(currency && currency.deposit_enabled)}
					className="desktop-paypal-deposit__button"
					onClick={() => {
						handleUpdateTransactionId();
					}}
				>
					Submit Transaction ID
				</button>
				<button className="desktop-paypal-deposit__button bg-danger ml-3" onClick={() => {}}>
					Cancel order
				</button>
			</div>
		</div>
	);
};
