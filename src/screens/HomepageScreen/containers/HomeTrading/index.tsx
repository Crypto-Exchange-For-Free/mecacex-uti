import { Decimal } from 'components/Decimal';
import DecimalJS from 'decimal.js';
import { QUOTE_CURRENCIES } from 'constants/index';
import {
    useAllChildCurrenciesFetch,
    useCurrenciesFetch,
    useMarketsFetch,
    useMarketsTickersFetch,
} from 'hooks';
import _toLower from 'lodash/toLower';
import _toNumber from 'lodash/toNumber';
import {
    Market,
    selectAllChildCurrencies,
    selectCurrencies,
    selectMarketTickers,
    selectMarkets,
} from 'modules';
import { plus } from 'number-precision';
import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import _toUpper from 'lodash/toUpper';
import { divide } from 'lodash';
import { CurrencyIcon } from 'components/CurrencyIcon';
import { useTranslate } from 'hooks/useTranslate';
import { MarketLineChart } from 'components';
import appRouter from 'routes/AppRoute';
import { useGetPriceCurrency } from 'hooks/useGetPriceCurrency';

export const DEFAULT_TICKER = {
    amount: '0.0',
    last: '0.0',
    high: '0.0',
    open: '0.0',
    low: '0.0',
    price_change_percent: '+0.00%',
    volume: '0.0',
    avg_price: '0',
};
export const DEFAULT_MARKET = {
    id: '',
    marketID: '',
    last_price: '',
    price_change_percent: '',
    volume: 0,
    baseCurrency: '',
    quoteCurrency: '',
    high: '+0.00',
    low: '+00.00%',
    isDecreasing: false,
    amount_precision: 0,
};

const LIMIT_CURRENCY_LEFT = 6;
const LIMIT_CURRENCY_RIGHT = 3;
const CHART_TIME_FROM = Math.floor(Date.now() / 1000) - 60 * 24 * 60 * 1000;
const CHART_TIME_TO = Math.floor(Date.now() / 1000);

const HomeTrading = () => {
    const translate = useTranslate();
    const { getPriceCurrency } = useGetPriceCurrency();
    const currencies = useSelector(selectCurrencies);
    const allChildCurrencies = useSelector(selectAllChildCurrencies);

    const markets = useSelector(selectMarkets);
    const marketTickers = useSelector(selectMarketTickers);

    // side effects
    useCurrenciesFetch();
    useAllChildCurrenciesFetch();
    useMarketsFetch();
    useMarketsTickersFetch();

    const tableColumnTitle = [
        translate('page.homepage.trandingOppotunity.trandingPairs'),
        translate('page.homepage.trandingOppotunity.lastTrandedPrice'),
        translate('page.homepage.trandingOppotunity.24hChange'),
        translate('page.homepage.trandingOppotunity.chart'),
        translate('page.homepage.trandingOppotunity.tradeButton'),
    ];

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
        const { price_change_percent, isDecreasing } =
            allBaseMarket.find(market => market.id.includes('usdt')) || DEFAULT_MARKET;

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
                    ? Decimal.format(
                          (marketTickers[market.id] || DEFAULT_TICKER).last,
                          market.price_precision,
                      )
                    : '0.00';
                const open = market ? (marketTickers[market.id] || DEFAULT_TICKER).open : '0.00';
                const price_change_percent = market
                    ? (marketTickers[market.id] || DEFAULT_TICKER).price_change_percent
                    : '0.00%';
                const volume = market
                    ? Decimal.format(
                          (marketTickers[market.id] || DEFAULT_TICKER).volume,
                          market.amount_precision,
                      )
                    : '0.00';

                const high = Decimal.format(
                    Number((marketTickers[market.id] || DEFAULT_TICKER).high),
                    market.price_precision,
                );
                const low = Decimal.format(
                    Number((marketTickers[market.id] || DEFAULT_TICKER).low),
                    market.price_precision,
                );
                const change = +last - +open;
                const baseCurrency = market_id.split('/')[0];
                const quoteCurrency = market_id.split('/')[1];
                const baseVolume =
                    divide(_toNumber(volume), _toNumber(marketTickers[market.id]?.last)) || 0;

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

    const currenciesInfo = useMemo(() => {
        const data = currenciesRender
            .map(currency => getInfoCurrency(currency.id))
            .filter(currency => currency.id !== '');
        return data;
    }, [currenciesRender, currencies, marketTickers]);

    // const hotCoins = useMemo(() => {
    // 	return [...currenciesInfo]
    // 		.sort((prev, next) => {
    // 			return +next.price_change_percent.replace('%', '') - +prev.price_change_percent.replace('%', '');
    // 		})
    // 		.slice(0, LIMIT_CURRENCY_LEFT);
    // }, [currenciesInfo, currenciesRender]);

    const topLosers = [...currenciesInfo]
        .sort((prev, next) => {
            return (
                +prev.price_change_percent.replace('%', '') -
                +next.price_change_percent.replace('%', '')
            );
        })
        .slice(0, LIMIT_CURRENCY_RIGHT);

    const valueLeaders = [...currenciesInfo]
        .sort((prev, next) => {
            return +next.last_price - +prev.last_price;
        })
        .slice(0, LIMIT_CURRENCY_LEFT);

    const newCoins = [...currenciesInfo]
        .sort((prev, next) => {
            return +next.position - +prev.position;
        })
        .slice(0, LIMIT_CURRENCY_RIGHT);

    const rightTableRender = [
        {
            title: translate('page.homePage.marketOverview.TopLosers'),
            currencies: topLosers,
        },
        {
            title: translate('page.homePage.marketOverview.NewCoins'),
            currencies: newCoins,
        },
    ];

    const handleClickCurrency = (currency_id: string) => {
        const currentMarket: Market | undefined = markets.find(
            item => item.id === currency_id.toLowerCase(),
        );

        if (currentMarket) {
            appRouter.redirectToTrading(currentMarket);
        }
    };

    return (
        <div className='home-trading'>
            <div className='home-trading-title mt-5 mb-5'>
                {translate('page.homePage.marketOverview.title')}
            </div>
            <div className='home-trading__body'>
                <div className='home-trading__body__top-coin'>
                    <table className='home-trading__body__top-coin__table'>
                        <div className='home-trading__body__top-coin__table__title'>
                            {translate('page.homePage.marketOverview.ValueLeaders')}
                        </div>
                        <tr className='home-trading__body__top-coin__table__top-row'>
                            {tableColumnTitle.map((col, index) => {
                                return <th key={index}>{col}</th>;
                            })}
                        </tr>
                        {valueLeaders.map(coin => (
                            <tr className='home-trading__body__top-coin__table__row' key={coin.id}>
                                <td className='home-trading__body__top-coin__table__row__coin-label'>
                                    <CurrencyIcon
                                        currency_id={coin.baseCurrency}
                                        className='item-icon'
                                        style={{
                                            height: '3rem',
                                        }}
                                    />
                                    <span className='home-trading__body__top-coin__table__row__coin-label__container'>
                                        <span className='home-trading__body__top-coin__table__row__coin-label__tag'>
                                            {coin.baseCurrency}
                                        </span>
                                        <span className='home-trading__body__top-coin__table__row__coin-label__name'>
                                            {coin['currencyName']}
                                        </span>
                                    </span>
                                </td>
                                <td className='home-trading__body__top-coin__table__row__price'>
                                    {getPriceCurrency(coin.baseCurrency)}
                                </td>
                                <td
                                    className='home-trading__body__top-coin__table__row__change'
                                    style={{
                                        color: coin.isDecreasing
                                            ? 'var(--system-red)'
                                            : 'var(--bids)',
                                    }}
                                >
                                    {coin.price_change_percent}
                                </td>
                                <td className='home-trading__body__top-coin__table__row__chart'>
                                    <MarketLineChart
                                        market={coin.baseCurrency.toLowerCase() + 'usdt'}
                                        from={CHART_TIME_FROM}
                                        to={CHART_TIME_TO}
                                    />
                                </td>
                                <td>
                                    <button
                                        className='home-trading__body__top-coin__table__row__trade-button'
                                        onClick={() => handleClickCurrency(coin.id.toLowerCase())}
                                    >
                                        {translate('page.homepage.trandingOppotunity.tradeButton')}
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {[1, 2, 3, 4, 5, 6]
                            .slice(0, LIMIT_CURRENCY_LEFT - valueLeaders.length)
                            .map(item => (
                                <tr
                                    className='home-trading__body__top-coin__table__empty'
                                    key={item}
                                >
                                    <td>
                                        <div></div>
                                    </td>
                                </tr>
                            ))}
                    </table>
                </div>

                <div className='home-trading__body__info'>
                    {rightTableRender.map(tableInfo => (
                        <div key={tableInfo.title}>
                            <div className='home-trading__body__info__title'>{tableInfo.title}</div>
                            <table className='home-trading__body__info__table'>
                                <tr>
                                    <th></th>
                                    <th></th>
                                    <th></th>
                                </tr>
                                {tableInfo.currencies.map(coin => (
                                    <tr
                                        key={coin.marketID}
                                        className='home-trading__body__info__table__row'
                                        onClick={() => handleClickCurrency(coin.id.toLowerCase())}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <td className='home-trading__body__info__table__row__coin-label'>
                                            <CurrencyIcon
                                                currency_id={coin.baseCurrency}
                                                className='item-icon'
                                                style={{
                                                    height: '3rem',
                                                }}
                                            />
                                            <span className='home-trading__body__top-coin__table__row__coin-label__container'>
                                                <span className='home-trading__body__info__table__row__coin-label__tag'>
                                                    {coin.baseCurrency}
                                                </span>
                                                <span className='home-trading__body__info__table__row__coin-label__name'>
                                                    {coin['currencyName']}
                                                </span>
                                            </span>
                                        </td>
                                        <td className='home-trading__body__info__table__row__price'>
                                            {' '}
                                            {getPriceCurrency(coin.baseCurrency)}
                                        </td>
                                        <td
                                            className='home-trading__body__info__table__row__change'
                                            style={{
                                                color: coin.isDecreasing
                                                    ? 'var(--system-red)'
                                                    : 'var(--bids)',
                                            }}
                                        >
                                            {coin.price_change_percent}
                                        </td>
                                    </tr>
                                ))}
                                {[1, 2, 3]
                                    .slice(0, LIMIT_CURRENCY_RIGHT - tableInfo.currencies.length)
                                    .map((_, index) => (
                                        <tr
                                            key={index}
                                            className='home-trading__body__info__table__empty'
                                        >
                                            <td>
                                                <div></div>
                                            </td>
                                        </tr>
                                    ))}
                            </table>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HomeTrading;
