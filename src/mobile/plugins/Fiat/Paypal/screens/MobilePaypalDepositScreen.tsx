import { getPaypalDepositHistory } from 'modules/plugins/fiat/paypal';
import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { PaypalDeposit } from '../components';
import { PaypalDepositSummary } from '../components/PaypalDepositSummary';

interface PaypalDepositScreenProps {
	currency_id: string;
}
export const MobilePaypalDepositScreen = (props: PaypalDepositScreenProps) => {
	const { currency_id } = props;
	// dispatch
	const dispatch = useDispatch();

	const dispatchFetchPaypalDepositHistory = React.useCallback(() => dispatch(getPaypalDepositHistory({ limit: 100 })), [
		dispatch,
	]);

	useEffect(() => {
		dispatchFetchPaypalDepositHistory();
	}, []);

	return (
		<div className="container mt-3">
			<div className="d-flex flex-wrap">
				<div className="col-md-12 p-0">
					<PaypalDeposit currency_id={currency_id} />
					<PaypalDepositSummary currency_id={currency_id} />
				</div>
			</div>
		</div>
	);
};
