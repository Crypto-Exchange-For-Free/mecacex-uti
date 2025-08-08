import React, { useState } from 'react';
import { selectCurrencies } from 'modules';
import {
	selectPaypalLatestDepositData,
	getLatestPaypalDeposit,
	selectPaypalLatestDepositLoading,
} from 'modules/plugins/fiat/paypal';
import { useDispatch, useSelector } from 'react-redux';
import _get from 'lodash/get';
import _toLower from 'lodash/toLower';
import _find from 'lodash/find';
import { NewModal } from 'components';
import { EnterPaypalTransactionID } from '../EnterPaypalTransactionID';
import { CreatePaypalDeposit } from '../CreatePaypalDeposit';
import { ConfirmPaypalDepositModal } from '../ConfirmPaypalDepositModal';
// import { DepositWaiting } from '../DepositWaiting';
interface PaypalDepositProps {
	currency_id: string;
}

export const PaypalDeposit = (props: PaypalDepositProps) => {
	// props
	const { currency_id } = props;

	// selectors
	const latestDeposit = useSelector(selectPaypalLatestDepositData);
	const isLatestDepositFetching = useSelector(selectPaypalLatestDepositLoading);
	const currencies = useSelector(selectCurrencies);

	// dispatch
	const dispatch = useDispatch();

	// state
	const [amountPaypalDepositState, setAmountPaypalDepositState] = React.useState('');
	const [stepState, setStepState] = useState(1);

	const currency = _find(currencies, { id: _toLower(currency_id) });

	// side-effects
	React.useEffect(() => {
		dispatch(getLatestPaypalDeposit());
	}, []);

	const DepositComponent = () => {
		const latestDepositStatus: number | false = _get(latestDeposit, 'status', false);

		if (!latestDeposit) {
			return (
				<CreatePaypalDeposit
					amount={amountPaypalDepositState}
					setAmount={amount => setAmountPaypalDepositState(amount)}
					currency={currency}
					nextStep={() => {
						setStepState(2);
					}}
				/>
			);
		}

		

		switch (latestDepositStatus) {
			case 0:
				return <EnterPaypalTransactionID currency={currency} latestDeposit={latestDeposit} />;
			// case 1:
			// 	return <DepositWaiting />;
			default:
				return (
					<CreatePaypalDeposit
						amount={amountPaypalDepositState}
						setAmount={amount => setAmountPaypalDepositState(amount)}
						currency={currency}
						nextStep={() => {
							setStepState(2);
						}}
					/>
				);
		}
	};

	return (
		<div className="desktop-paypal-deposit">
			{DepositComponent()}
			<div hidden={!isLatestDepositFetching} className="desktop-paypal-deposit__loading">
				<div className="d-flex justify-content-center h-100 align-items-center">
					<div className="spinner-border" role="status">
						<span className="sr-only">Loading...</span>
					</div>
				</div>
			</div>
			<NewModal
				type='default'
				show={stepState === 2}
				onHide={() => {
					setStepState(1);
				}}
				titleModal={'Confirm'}
				bodyModal={
					<ConfirmPaypalDepositModal
						currency={currency}
						amount={amountPaypalDepositState}
						openTutorialModal={() => setStepState(3)}
						completeOrder={() => setStepState(1)}
						resetAmount={() => setAmountPaypalDepositState('')}
					/>
				}
			/>
			<NewModal
				type='default'
				show={stepState === 3}
				onHide={() => {
					setStepState(2);
				}}
				titleModal={'Send Paypal Money'}
				bodyModal={
					<div>
						<iframe width="100%" height="400px" src="https://www.youtube.com/embed/C7Mhi5PS7TA?autoplay=1&mute=1" />
						<div className="mt-5 d-flex justify-content-center">
							<button className="desktop-paypal-deposit__button" onClick={() => setStepState(2)}>
								Back
							</button>
						</div>
					</div>
				}
			/>
		</div>
	);
};
