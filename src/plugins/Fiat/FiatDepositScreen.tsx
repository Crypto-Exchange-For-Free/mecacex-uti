import { setDocumentTitle } from 'helpers';
import _toLower from 'lodash/toLower';
import { currenciesFetch } from 'modules';
import React from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router';
import { PaypalDepositScreen } from './Paypal/screens/PaypalDepositScreen';

export const FiatDepositScreen = () => {
	const { currency_id } = useParams<{ currency_id: string }>();

	// dispatch
	const dispatch = useDispatch();

	// intl
	const intl = useIntl();

	setDocumentTitle(intl.formatMessage({ id: 'page.body.wallets.tabs.deposit' }));

	React.useEffect(() => {
		dispatch(currenciesFetch());
	}, []);

	switch (_toLower(currency_id)) {
		case 'paypal':
			return <PaypalDepositScreen currency_id={_toLower(currency_id)} />;

		default:
			return null;
	}
};
