import { currenciesFetch, selectCurrencies } from 'modules';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

interface CurrencyIconProps extends React.DetailedHTMLProps<React.ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement> {
	currency_id: string;
	isCircle?: boolean;
}
export const CurrencyIcon = (props: CurrencyIconProps) => {
	const { isCircle, currency_id, style } = props;
	const dispatch = useDispatch();
	const currencies = useSelector(selectCurrencies);

	useEffect(() => {
		if (!currencies.length) {
			dispatch(currenciesFetch());
		}
	}, []);

	const findIcon = () => {
		try {
			const currency = currencies.find(currency => currency?.id?.toLowerCase() === currency_id?.toLowerCase());

			if (currency) {
				return currency.icon_url;
			}

			return require(`../../assets/crypto-icons/${currency_id?.toLowerCase()}.svg`).default;
		} catch (err) {
			return require('../../assets/crypto-icons/generic.svg').default;
		}
	};

	return <img {...props} style={{ ...style, ...(isCircle ? { borderRadius: 50 } : {}) }} src={findIcon()} alt={currency_id} />;
};
