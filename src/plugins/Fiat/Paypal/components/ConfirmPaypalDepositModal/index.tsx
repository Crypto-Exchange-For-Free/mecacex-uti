import React from 'react';
import _toNumber from 'lodash/toNumber';
import _toLower from 'lodash/toLower';
import _toUpper from 'lodash/toUpper';
import _find from 'lodash/find';
import { minus } from 'number-precision';
import { Currency } from 'modules';
import { useIntl } from 'react-intl';
import { createPaypalDeposit } from 'modules/plugins/fiat/paypal';
import { useDispatch } from 'react-redux';

interface IConfirmModalProps {
	amount: string;
	currency?: Currency;
	openTutorialModal: () => void;
	completeOrder: () => void;
	resetAmount: () => void;
}

export const ConfirmPaypalDepositModal = (props: IConfirmModalProps) => {
	// intl
	const intl = useIntl();

	// props
	const { amount, currency, openTutorialModal, completeOrder, resetAmount } = props;

	// dispatch
	const dispatch = useDispatch();

	const handlePurchasePaypal = () => {
		completeOrder();
		resetAmount();
		dispatch(
			createPaypalDeposit({
				amount: _toNumber(amount),
			}),
		);
	};

	return (
		<>
			{SummaryTable()}
			<div className="alert alert-success" role="alert">
				💸 Please send ${amount} to email: <strong>business@bixonex.com</strong>.
			</div>
			<div className="alert alert-danger" role="alert">
				❌ Don't include any information related to <strong>blockchain</strong>, <strong>crуptocurrencу</strong> in
				message when you're sending paypal money.
			</div>
			<div onClick={openTutorialModal} className="alert alert-warning mt-3" role="alert" style={{ cursor: 'pointer' }}>
				❓ How to send money with Paypal
			</div>

			<div className="mt-3 d-flex justify-content-center">
				<button className="desktop-paypal-deposit__button" onClick={handlePurchasePaypal}>
					Confirm
				</button>
			</div>
		</>
	);

	function SummaryTable() {
		return (
			<table className="w-100">
				<tbody>
					<tr>
						<td>
							<h5 className="font-weight-bold">Amount</h5>
						</td>
						<td className="text-right">
							<h5>
								{_toNumber(amount)} {_toUpper(currency?.id)}
							</h5>
						</td>
					</tr>
					<tr>
						<td>
							<h5 className="font-weight-bold">Fee</h5>
						</td>
						<td className="text-right">
							<h5>
								{_toNumber(currency?.deposit_fee)} {_toUpper(currency?.id)}
							</h5>
						</td>
					</tr>
					<tr>
						<td>
							<h5 className="font-weight-bold">
								{intl.formatMessage({ id: 'page.body.wallets.tabs.withdraw.content.total' })}:
							</h5>
						</td>
						<td className="text-right">
							<h5>
								{minus(amount, currency?.deposit_fee || 0)} {_toUpper(currency?.id)}
							</h5>
						</td>
					</tr>
				</tbody>
			</table>
		);
	}
};
