import {
	useAllChildCurrenciesFetch,
	useCurrenciesFetch,
	useDepthFetch,
	useEventsFetch,
	useMarketsFetch,
	useMarketsTickersFetch,
} from 'hooks';
import { selectAllChildCurrencies, selectCurrencies, selectMarketTickers, selectMarkets, selectUserLoggedIn } from 'modules';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import _toLower from 'lodash/toLower';
import _toNumber from 'lodash/toNumber';
import _toUpper from 'lodash/toUpper';
import { plus } from 'number-precision';
import { DEFAULT_CURRENCY_PRECISION, DEFAULT_MARKET, QUOTE_CURRENCIES } from 'constants/index';
import { Decimal } from 'components/Decimal';
import { divide } from 'lodash';
import { NewAllMarketList } from 'mobile/components';
import { DEFAULT_TICKER } from 'screens/HomepageScreen/containers/HomeTrading';
import { Announcment } from '../../containers/Announcements/Announcment';
import { BoxImg } from '../../containers/Announcements/BoxImg';
import CoinFilterTable from 'mobile/components/CoinFilterTable';
import LoginImage from '../../assets/images/LoginHome.svg';
import { Button, Image } from 'antd';
import { useHistory } from 'react-router';
import { useTranslate } from 'hooks/useTranslate';
import SearchMarket from 'mobile/components/SearchMarket';
type HomeMarketTab = 'trading' | 'gainer' | 'new';
const LIMIT_TABLE = 8;
const NewHomePage = () => {
	useMarketsFetch();
	useMarketsTickersFetch();
	useDepthFetch();
	useEventsFetch();
	const history = useHistory();
	const translate = useTranslate();
	const isLogin = useSelector(selectUserLoggedIn);
	const [homeMarketTab, setHomeMarketTab] = useState<HomeMarketTab>('trading');
	const setActiveTab = (e: React.MouseEvent<HTMLButtonElement>) => {
		const clickedTab = e.currentTarget.dataset.tab as HomeMarketTab;
		setHomeMarketTab(clickedTab);
	};
	const getActiveClass = (tab: HomeMarketTab) => {
		return tab === homeMarketTab ? 'active' : '';
	};

	const currencies = useSelector(selectCurrencies);
	const allChildCurrencies = useSelector(selectAllChildCurrencies);
	const markets = useSelector(selectMarkets);
	const marketTickers = useSelector(selectMarketTickers);

	const [textSearch, setTextSearch] = React.useState('');
	useCurrenciesFetch();
	useAllChildCurrenciesFetch();
	useMarketsFetch();
	useMarketsTickersFetch();
	const getPrecision = (currencyId: string) => {
		const currency = currencies.find(_currency => _currency.id === currencyId.toLowerCase());
		const precision = currency ? currency.precision : DEFAULT_CURRENCY_PRECISION;
		return (value: number) => {
			const formattedValue = value.toFixed(precision);
			const trimmedValue = parseFloat(formattedValue).toString();
			return trimmedValue;
		};
	};
	const getInfoCurrency = (currency_id: string) => {
		const allBaseMarket = getAllMarketByBaseCurrency(currency_id);

		if (!allBaseMarket.length) {
			return {
				...DEFAULT_MARKET,
				priceUSD: 0,
				totalVolume: 0,
				position: 0,
			};
		}
		const info = currenciesRender.find(currency => currency.id === _toLower(currency_id));
		const { price_change_percent, isDecreasing } = (allBaseMarket.find(market => market.id.includes('usdt')) ||
			DEFAULT_MARKET) as any;

		const totalVolume = allBaseMarket.reduce((volume, curr) => {
			return plus(+volume, curr.baseVolume);
		}, 0);

		const data = {
			...allBaseMarket[0],
			priceUSD: info?.price || 0,
			position: _toNumber(info?.position),
			totalVolume,
			price_change_percent,
			isDecreasing,
			currencyName: info?.name || 'name',
		};

		return data;
	};

	const getAllMarketByBaseCurrency = (currency = '') => {
		return markets
			.filter(
				market =>
					market.base_unit.toLowerCase().includes(currency.toLowerCase()) &&
					!QUOTE_CURRENCIES.includes(currency.toLowerCase()),
			)
			.map(market => {
				const market_id = market ? _toUpper(market.name) : '';
				const id = market.id;
				const last = market
					? Decimal.format((marketTickers[market.id] || DEFAULT_TICKER).last, market.price_precision)
					: '0.00';
				const open = market ? (marketTickers[market.id] || DEFAULT_TICKER).open : '0.00';
				const price_change_percent = market ? (marketTickers[market.id] || DEFAULT_TICKER).price_change_percent : '0.00%';
				const volume = market
					? Decimal.format((marketTickers[market.id] || DEFAULT_TICKER).volume, market.amount_precision)
					: '0.00';

				const high = Decimal.format(Number((marketTickers[market.id] || DEFAULT_TICKER).high), market.price_precision);
				const low = Decimal.format(Number((marketTickers[market.id] || DEFAULT_TICKER).low), market.price_precision);
				const change = +last - +open;
				const baseCurrency = market_id.split('/')[0];
				const quoteCurrency = market_id.split('/')[1];
				const baseVolume = divide(_toNumber(volume), _toNumber(marketTickers[market.id]?.last)) || 0;

				return {
					id,
					marketID: market_id,
					last_price: last,
					price_change_percent,
					baseVolume: baseVolume,
					baseCurrency,
					quoteCurrency,
					high,
					low,
					isDecreasing: +(change || 0) < 0,
					amount_precision: market.amount_precision,
				};
			});
	};

	const currenciesRender = React.useMemo(() => {
		const allChildCurrencyIds = allChildCurrencies.map(currency => currency.id);
		return currencies.filter(option => !allChildCurrencyIds.includes(_toLower(option.id)));
	}, [allChildCurrencies, currencies]);

	const currenciesInfo = React.useMemo(() => {
		const data = currenciesRender.map(currency => getInfoCurrency(currency.id)).filter(currency => currency.id !== '');
		return data;
	}, [currenciesRender, currencies, marketTickers]);
	const topGainers = [...currenciesInfo]
		.sort((prev, next) => {
			return +(next as any).price_change_percent.replace('%', '') - +(prev as any).price_change_percent.replace('%', '');
		})
		.slice(0, LIMIT_TABLE);

	const newCoins = [...currenciesInfo]
		.sort((prev, next) => {
			return +next.position - +prev.position;
		})
		.slice(0, LIMIT_TABLE);
	const renderTable = () => {
		switch (homeMarketTab) {
			case 'trading':
				return <NewAllMarketList   valueSearch={textSearch} setValueSearch={setTextSearch} hideFavorite={true} />
			case 'gainer':
				return <CoinFilterTable getPrecision={getPrecision} listData={topGainers} />;
			case 'new':
				return <CoinFilterTable getPrecision={getPrecision} listData={newCoins} />;
			default:
				return null;
		}
	};
	const renderLoginSection = () => (
		<div className="d-flex flex-column justify-content-between align-items-center h-100 td-mobile-screen-home_login-box">
			<Image preview={false} width={180} src={LoginImage} alt="Login Image" />
			<Button onClick={() => history.push('/login')}>Login / Sign up</Button>
		</div>
	);
	return (
		<div className="td-mobile-screen-home">
			<div className="td-mobile-screen-home__box-img">{isLogin ? <BoxImg /> : renderLoginSection()}</div>
			<div className="td-mobile-screen-home__box-announcment">
				<Announcment />
			</div>

			<div className="td-mobile-screen-home__tabs">
				<button
					className={`td-mobile-screen-home__tabs-item ${getActiveClass('trading')}`}
					data-tab="trading"
					onClick={setActiveTab}
				>
					{translate('page.homepage.head.trading')}
				</button>
				<button
					className={`td-mobile-screen-home__tabs-item ${getActiveClass('gainer')}`}
					data-tab="gainer"
					onClick={setActiveTab}
				>
					{translate('page.homepage.table.head.gainer')}
				</button>
				<button
					className={`td-mobile-screen-home__tabs-item ${getActiveClass('new')}`}
					data-tab="new"
					onClick={setActiveTab}
				>
					{translate('page.homepage.table.head.new')}
				</button>
			</div>
			<div className="td-mobile-screen-home__market-main">{renderTable()}</div>
		</div>
	);
};

export const HomePageScreenMobile = React.memo(NewHomePage);
