import {
    useAllChildCurrenciesFetch,
    useCurrenciesFetch,
    useMarketsFetch,
    useMarketsTickersFetch,
} from 'hooks';
import {
    selectAllChildCurrencies,
    selectCurrencies,
    selectMarketTickers,
    selectMarkets,
} from 'modules';
import React, { memo } from 'react';
import { useSelector } from 'react-redux';
import {
    DEFAULT_MARKET,
    DEFAULT_TICKER,
} from '../../screens/HomepageScreen/containers/HomeTrading';
import _toLower from 'lodash/toLower';
import _toNumber from 'lodash/toNumber';
import _toUpper from 'lodash/toUpper';
import { plus } from 'number-precision';
import { QUOTE_CURRENCIES } from 'constants/index';
import { Decimal } from 'components/Decimal';
import { divide, isEqual } from 'lodash';
import { CurrencyIcon } from 'components/CurrencyIcon';
import { useTranslate } from 'hooks/useTranslate';
import appRouter from 'routes/AppRoute';
import { useGetPriceCurrency } from 'hooks/useGetPriceCurrency';

const LIMIT_TABLE = 3;

function MarketOverview() {
    const translate = useTranslate();
    const currencies = useSelector(selectCurrencies, isEqual);
    const allChildCurrencies = useSelector(selectAllChildCurrencies);
    const markets = useSelector(selectMarkets, isEqual);
    const marketTickers = useSelector(selectMarketTickers);

    useCurrenciesFetch();
    useAllChildCurrenciesFetch();
    useMarketsFetch();
    useMarketsTickersFetch();

    const { getPriceCurrency } = useGetPriceCurrency();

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

    const currenciesInfo = React.useMemo(() => {
        const data = currenciesRender
            .map(currency => getInfoCurrency(currency.id))
            .filter(currency => currency.id !== '');
        return data;
    }, [currenciesRender, currencies, marketTickers]);

    const trendingCoins = [...currenciesInfo]
        .sort((prev, next) => {
            return +next.last_price - +prev.last_price;
        })
        .slice(0, LIMIT_TABLE);

    const topGainers = [...currenciesInfo]
        .sort((prev, next) => {
            return (
                +next.price_change_percent.replace('%', '') -
                +prev.price_change_percent.replace('%', '')
            );
        })
        .slice(0, LIMIT_TABLE);

    const topLosers = [...currenciesInfo]
        .sort((prev, next) => {
            return (
                +prev.price_change_percent.replace('%', '') -
                +next.price_change_percent.replace('%', '')
            );
        })
        .slice(0, LIMIT_TABLE);

    const tableRender = [
        {
            title: translate('page.marketsLists.marketsOverview.trending.header'),
            currencies: trendingCoins,
        },
        {
            title: translate('page.marketsLists.marketsOverview.topGainers.header'),
            currencies: topGainers,
        },
        {
            title: translate('page.marketsLists.marketsOverview.topLosers.header'),
            currencies: topLosers,
        },
    ];

    return (
        <div className='desktop-market-overview'>
            <div className='desktop-market-overview__title'>
                {translate('page.marketsLists.marketsOverview.header')}
            </div>
            {tableRender.map(table => (
                <div className='desktop-market-overview__table-wrapper' key={table.title}>
                    <div>{table.title}</div>
                    <table>
                        {table.currencies.map(currency => (
                            <tr
                                key={currency.marketID}
                                onClick={() =>
                                    appRouter.redirectToTrading(
                                        currency.baseCurrency + currency.quoteCurrency,
                                    )
                                }
                            >
                                <td className='currency-icon'>
                                    <CurrencyIcon
                                        currency_id={currency.baseCurrency}
                                        className='item-icon'
                                        style={{
                                            height: '2rem',
                                            width: '2rem',
                                        }}
                                    />
                                </td>
                                <td className='market-name'>{currency.marketID}</td>
                                <td className='price'>{getPriceCurrency(currency.baseCurrency)}</td>
                                <td
                                    className='change-percentage'
                                    style={{
                                        color: currency.isDecreasing
                                            ? 'var(--system-red)'
                                            : 'var(--bids)',
                                    }}
                                >
                                    {currency.price_change_percent}
                                </td>
                            </tr>
                        ))}
                    </table>
                </div>
            ))}
        </div>
    );
}

export default memo(MarketOverview);
