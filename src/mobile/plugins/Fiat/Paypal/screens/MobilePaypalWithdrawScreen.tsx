import { getPaypalWithdrawHistory } from 'modules/plugins/fiat/paypal/actions/withdraw';
import React from 'react';
import { useDispatch } from 'react-redux';
import { PaypalWithdrawSummary, PaypalWithdraw } from '../components';

interface PaypalScreenProps {
	currency_id: string;
}
export const MobilePaypalWithdrawScreen = (props: PaypalScreenProps) => {
	const { currency_id } = props;

	// dispatch
	const dispatch = useDispatch();

	// effects
	React.useEffect(() => {
		dispatch(getPaypalWithdrawHistory({ currency_id: currency_id }));
	}, []);

	return (
		<div className="container-fluid mt-3">
			<div className="d-flex flex-wrap">
				<div className="col-md-12 p-0">
					<PaypalWithdraw currency_id={currency_id} />
					<PaypalWithdrawSummary currency_id={currency_id} />
				</div>
			</div>
		</div>
	);
};
