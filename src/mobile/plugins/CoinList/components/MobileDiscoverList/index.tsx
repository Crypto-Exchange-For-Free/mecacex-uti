import { useTranslate } from 'hooks/useTranslate';
import { toNumber, toUpper } from 'lodash';
import { Market, selectCurrencies, selectMarkets, selectMarketTickers } from 'modules';
import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const skeletonMarket: Market = {
    id: "sklt",
	name: "SKLT/SKLT",
	base_unit: "btc",
	quote_unit: "usdt",
	min_price: "1",
	max_price: "1",
	min_amount: "1",
	amount_precision: 1,
	price_precision: 1,
	state: "active",
	filters: [],
}

const skeletonMarketTicker = {
    amount: "0.0",
	avg_price: "0.0",
	high: "0.0",
	last: "0.0",
	low: "0.0",
	open: "0.0",
	price_change_percent: "0.0%",
	volume: "0.0",
}

export function MobileDiscoverList() {
    const translate = useTranslate();

    const currencies = useSelector(selectCurrencies);
    const markets = useSelector(selectMarkets);
    const marketTickers = useSelector(selectMarketTickers);

    const list = currencies.map((currency) => {
        const market = markets.find((market) => (market.id === currency.id + 'usdt'));
        const marketTicker = (market && marketTickers[market.id]) || skeletonMarketTicker;
        return {
            market,
            currency,
            marketTicker,
            price_change_percent_number: toNumber(marketTicker.price_change_percent.substring(0, marketTicker.price_change_percent.length - 1))
        }
    }).filter((item) => item.market && item.market.id !== 'sklt');

    const hotCurrency = list.sort((prev, next) => (
        +next.marketTicker.last - +prev.marketTicker.last
    )).slice(0, 5);
    const topGainerCurrency = list.sort((prev, next) => (
        next.price_change_percent_number - prev.price_change_percent_number
    )).slice(0, 5);

    const tables = [
        {
            label: translate('page.coinList.discover.hot'),
            content: hotCurrency
        },
        {
            label: translate('page.coinList.discover.topGainer'),
            content: topGainerCurrency
        },
    ]

    return (
        <div className='mobile-discover-list'>
            {tables.map((table) => (
                <div className="mobile-discover-list__table" key={table.label}>
                    <div className="mobile-discover-list__table__title">{table.label}</div>
                    <div className="mobile-discover-list__table__content">
                        {table.content.map((item) => (
                            <Link to={`/coin-list/detail/${item.currency.id}`} key={item.currency.id} className="mobile-discover-list__table__content__item">
                                <img src={item.currency.icon_url} alt="icon" className="mobile-discover-list__table__content__item__icon" />
                                <div className="mobile-discover-list__table__content__item__label">
                                    <div className="mobile-discover-list__table__content__item__label__name">{item.currency.name}</div>
                                    <div className="mobile-discover-list__table__content__item__label__currency-id">{toUpper(item.currency.id)}</div>
                                </div>
                                <div className="mobile-discover-list__table__content__item__stats">
                                    <div className="mobile-discover-list__table__content__item__stats__price">
                                        $ {parseFloat(toNumber(item.marketTicker.last).toFixed(item.currency.precision))}
                                    </div>
                                    <div
                                        className="mobile-discover-list__table__content__item__stats__percentage"
                                        style={{ color: item.price_change_percent_number < 0 ? "var(--system-red)" : "var(--green)" }}
                                    >{item.marketTicker.price_change_percent}</div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    )
}
