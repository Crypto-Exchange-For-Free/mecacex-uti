import React from 'react';
import { Currency } from 'modules';
import { useIntl } from 'react-intl';
import _toNumber from 'lodash/toNumber';
import _toLower from 'lodash/toLower';
import _toUpper from 'lodash/toUpper';
import _find from 'lodash/find';
interface ICreatePaypalDepositProps {
	currency?: Currency;
	nextStep: () => void;
	amount: string;
	setAmount: (amount: string) => void;
}
export const CreatePaypalDeposit = (props: ICreatePaypalDepositProps) => {
	// intl
	const intl = useIntl();

	// props
	const { currency, nextStep, amount, setAmount } = props;

	return (
		<div>
			<div className="d-flex justify-content-center">
				<img
					src="https://www.paypalobjects.com/marketing/web/us/en/digital-wallet/QR-footer-v2.svg"
					alt="paypal"
					width="200px"
				/>
			</div>

			<div className="mobile-paypal-deposit__amount-box mt-3">
				<input
					id="text-input-input-name"
					type="text"
					placeholder="Enter deposit amount"
					disabled={!(currency && currency.deposit_enabled)}
					value={amount}
					onChange={e => {
						const isPositiveNumber = /^\+?(0|[1-9]\d*)$/.test(e.target.value);
						const isValidAmount = e.target.value.trim() === '' || isPositiveNumber;
						isValidAmount && setAmount(e.target.value.trim());
					}}
				/>
			</div>
			<div className="mt-3 d-flex justify-content-center">
				<button
					disabled={!amount || !(currency && currency.deposit_enabled)}
					className="mobile-paypal-deposit__button"
					onClick={() => {
						nextStep();
					}}
				>
					{intl.formatMessage({ id: 'page.body.plugins.wallet.fiat.deposit.pay.with.paypal.button' })}
				</button>
			</div>
			<div className="mt-3">
				<p className="p-0">
					By clicking{' '}
					<strong>{intl.formatMessage({ id: 'page.body.plugins.wallet.fiat.deposit.pay.with.paypal.button' })}</strong>{' '}
					you agree to deposit with paypal. <br /> Please follow the next step to complete transaction.
				</p>
			</div>
		</div>
	);
};
