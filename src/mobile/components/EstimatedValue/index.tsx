import { estimateUnitValue, estimateValue } from 'helpers/estimateValue';
import { useCurrenciesFetch, useMarketsFetch, useMarketsTickersFetch, useWalletsFetch } from 'hooks';
import { selectCurrencies, selectMarkets, selectMarketTickers, selectWallets } from 'modules';
import * as React from 'react';
import { useSelector } from 'react-redux';
import { VALUATION_PRIMARY_CURRENCY, VALUATION_SECONDARY_CURRENCY } from '../../../constants';
import { EyeToggle } from 'components/EyeToggle';
import { useTranslate } from 'hooks/useTranslate';
import { WalletHistoryIcon } from 'mobile/assets/icons';
import { useHistory } from 'react-router';
import appRouter from 'routes/AppRoute';

interface EstimatedValue {
	estimatedValue?: number | string,
	estimatedSecondaryValue?: number | string,
};

const EstimatedValue = React.memo(({estimatedValue, estimatedSecondaryValue}: EstimatedValue) => {
	const translate = useTranslate();

	const wallets = useSelector(selectWallets);
	const markets = useSelector(selectMarkets);
	const currencies = useSelector(selectCurrencies);
	const tickers = useSelector(selectMarketTickers);
	estimatedValue = estimatedValue ?? estimateValue(VALUATION_PRIMARY_CURRENCY, currencies, wallets, markets, tickers);
	estimatedSecondaryValue = estimatedSecondaryValue ?? estimateUnitValue(
		VALUATION_SECONDARY_CURRENCY,
		VALUATION_PRIMARY_CURRENCY,
		+estimatedValue,
		currencies,
		markets,
		tickers,
	);

	useWalletsFetch();
	useMarketsFetch();
	useCurrenciesFetch();
	useMarketsTickersFetch();

	const [showValues, setShowValues] = React.useState(true);

	return (
		<div className="td-mobile-cpn-estimated-value">
			<div className="td-mobile-cpn-estimated-value__title">
				<div className="td-mobile-cpn-estimated-value__title__content">{translate('page.body.trade.header.marketDepths.content.cumulativeValue')} (BTC)</div>
				<EyeToggle handleClick={() => setShowValues(!showValues)}/>
				<div
					className="td-mobile-cpn-estimated-value__title__history"
					onClick={() => appRouter.redirectToWalletHistory()}
				>
					<WalletHistoryIcon className='td-mobile-cpn-estimated-value__title__history__icon'/>
				</div>
			</div>
			<div className="td-mobile-cpn-estimated-value__body">
				<div className="td-mobile-cpn-estimated-value__body__primary">{showValues ? estimatedValue : "**.****"}</div>
				<div className="td-mobile-cpn-estimated-value__body__secondary">~{showValues ? estimatedSecondaryValue : "**.****"} USD</div>

				{/* <div className="td-mobile-cpn-estimated-value__body-wrap">
					<span className="td-mobile-cpn-estimated-value__body-currency">
						{VALUATION_PRIMARY_CURRENCY.toUpperCase()}
					</span>
				</div>
				<div className="td-mobile-cpn-estimated-value__body-wrap">
					<span className="td-mobile-cpn-estimated-value__body-currency">
					</span>
				</div> */}
			</div>
		</div>
	);
});

export { EstimatedValue };
