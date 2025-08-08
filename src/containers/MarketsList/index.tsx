import * as React from 'react';

import Tab, { TabPane } from 'rc-tabs';
import { useSelector } from 'react-redux';
import { ButtonFIAT, ConvertUsd, MarketLineChart, MarketTable } from '../../components';

import { useMarketsFetch, useMarketsTickersFetch } from '../../hooks';
import { selectMarketTickers, selectMarkets } from '../../modules';

import { SearchIcon } from 'assets/icons';
import { CurrencyIcon } from 'components/CurrencyIcon';
import { FavoriteIcon } from 'components/Icons/FavoriteIcon';
import StorageKey from 'enums/Storage';
import { formatNumber } from 'helpers/formatNumber';
import useLocalStorage from 'hooks/useLocalStorage';
import { useTranslate } from 'hooks/useTranslate';
import { debounce, isEqual } from 'lodash';
import appRouter from 'routes/AppRoute';

const defaultTicker = {
    amount: '0.0',
    last: '0.0',
    high: '0.0',
    open: '0.0',
    low: '0.0',
    price_change_percent: '+0.00%',
    volume: '0.0',
};

enum TableHeaders {
    PAIR = 'pair',
    HIGH = 'high',
    PRICE_CHANGE_PERCENT = 'price_change_percent',
    LOW = 'low',
    LAST = 'last',
    VOLUME = 'volume',
    CHART = 'chart',
    TRADE = 'trade',
}

enum TabKey {
    FAVORITES = 'favorites',
    SPOT = 'spot',
}
const CHART_TIME_FROM = Math.floor(Date.now() / 1000) - 60 * 24 * 60 * 1000;
const CHART_TIME_TO = Math.floor(Date.now() / 1000);

const MarketsListComponent = () => {
    const translate = useTranslate();
    const [marketsFavorites, setMarketsFavorites] = useLocalStorage<string[]>(
        StorageKey.FAVORITE_MARKETS,
        [],
    );
    const [searchMarketInputState, setSearchMarketInputState] = React.useState('');

    const [marketPair, setMarketPair] = React.useState('usdt');

    useMarketsFetch();
    useMarketsTickersFetch();

    // useRangerConnectFetch();

    //selectors
    const markets = useSelector(selectMarkets, isEqual);
    const marketTickers = useSelector(selectMarketTickers, isEqual);
    const columns = React.useMemo(() => {
        return [
            {
                Header: translate('page.marketsLists.table.header.pair'),
                accessor: TableHeaders.PAIR,
            },
            {
                Header: translate('page.marketsLists.table.header.last'),
                accessor: TableHeaders.LAST,
            },
            {
                Header: translate('page.marketsLists.table.header.change'),
                accessor: TableHeaders.PRICE_CHANGE_PERCENT,
            },
            {
                Header: translate('page.marketsLists.table.header.high'),
                accessor: TableHeaders.HIGH,
            },
            {
                Header: translate('page.marketsLists.table.header.low'),
                accessor: TableHeaders.LOW,
            },
            {
                Header: translate('page.marketsLists.table.header.volume'),
                accessor: TableHeaders.VOLUME,
            },
            {
                Header: translate('page.marketsLists.table.header.chart'),
                accessor: TableHeaders.CHART,
            },
            {
                Header: translate('page.marketsLists.table.header.trade'),
                accessor: TableHeaders.TRADE,
            },
        ];
    }, []);
    const clickFavoritesMarket = (id: string) => {
        const currentIndex = marketsFavorites.findIndex(
            market => market.toLowerCase() === id.toLowerCase(),
        );
        if (currentIndex === -1) {
            marketsFavorites.push(id);
            setMarketsFavorites([...marketsFavorites]);
        } else {
            const newMarketFavorites = marketsFavorites.slice(0, currentIndex);
            setMarketsFavorites(newMarketFavorites);
        }
    };

    const formattedMarkets = markets
        .filter(
            market =>
                market.base_unit.toLowerCase().includes(searchMarketInputState.toLowerCase()) &&
                market.quote_unit.includes(marketPair),
        )
        .map(market => {
            const last = (marketTickers[market.id] || defaultTicker).last;
            const open = (marketTickers[market.id] || defaultTicker).open;
            const price_change_percent = String(
                (marketTickers[market.id] || defaultTicker).price_change_percent,
            );
            const high = (marketTickers[market.id] || defaultTicker).high;
            const low = (marketTickers[market.id] || defaultTicker).low;
            const volume = (marketTickers[market.id] || defaultTicker).volume;
            const change = (+last - +open).toFixed(market.price_precision);

            const marketChangeColor = +(change || 0) < 0 ? 'var(--asks)' : 'var(--bids)';
            const marketName = market.name.split('/');
            return {
                id: market.id,
                [TableHeaders.HIGH]: high,
                [TableHeaders.LOW]: low,
                [TableHeaders.PAIR]: (
                    <div className='d-flex flex-row align-items-center'>
                        <span onClick={() => clickFavoritesMarket(market.id)} className='mr-2'>
                            <FavoriteIcon active={marketsFavorites.includes(market.id)} />
                        </span>
                        <CurrencyIcon
                            currency_id={market.base_unit}
                            isCircle={true}
                            style={{ height: '3rem' }}
                        />
                        <span style={{ color: '#fff', marginLeft: 8 }}>{marketName[0]}</span>
                        <span style={{ color: '#737f92' }}>/</span>
                        <span style={{ color: '#737f92' }}>{marketName[1]}</span>
                    </div>
                ),
                [TableHeaders.LAST]: (
                    <span style={{ color: marketChangeColor }}>
                        <p className='m-0' style={{ color: 'var(--system-text-white-color' }}>
                            <ConvertUsd
                                value={last}
                                symbol={market.quote_unit}
                                precision={market.price_precision}
                            />
                        </p>
                    </span>
                ),
                [TableHeaders.VOLUME]: (
                    <span style={{ color: marketChangeColor }}>
                        {formatNumber(volume, market.amount_precision)}
                    </span>
                ),
                [TableHeaders.PRICE_CHANGE_PERCENT]: (
                    <span style={{ color: marketChangeColor }}>{price_change_percent}</span>
                ),
                [TableHeaders.CHART]: (
                    <MarketLineChart market={market.id} from={CHART_TIME_FROM} to={CHART_TIME_TO} />
                ),
                [TableHeaders.TRADE]: (
                    <button
                        onClick={() => appRouter.redirectToTrading(market.id)}
                        className='cx-market__btn-trading'
                    >
                        {translate('page.marketsLists.table.body.trade')}
                    </button>
                ),
            };
        });

    const favoriteMarkets = formattedMarkets.filter(e => marketsFavorites.includes(e.id));

    const handleSearchMarket = React.useMemo(
        () =>
            debounce((value: string) => {
                setSearchMarketInputState(value);
            }, 500),
        [],
    );

    const renderALTSmarkets = React.useCallback(() => {
        const marketsPair = [
            {
                name: translate('page.marketsLists.markets.all'),
                fill: '',
            },
            {
                name: 'USDT',
                fill: 'usdt',
            },
            {
                name: 'BTC',
                fill: 'btc',
            },
            {
                name: 'ETH',
                fill: 'eth',
            },
            {
                name: 'BNB',
                fill: 'bnb',
            },
            {
                name: 'XMR',
                fill: 'xmr',
            },
            {
                name: 'DOGE',
                fill: 'doge',
            },
            {
                name: 'LTC',
                fill: 'ltc',
            },
        ];

        return (
            <div className='row'>
                <div className='col-md-12 pt-3'>
                    {marketsPair.map((market, index) => {
                        return (
                            <ButtonFIAT
                                key={index}
                                id={index}
                                value={market.fill}
                                marketFiat={market.name}
                                setMarketPair={setMarketPair}
                                active={marketPair.toLowerCase() === market.fill.toLowerCase()}
                            />
                        );
                    })}
                </div>
            </div>
        );
    }, [marketPair]);

    return (
        <div className='cx-market-item'>
            <Tab
                defaultActiveKey={TabKey.SPOT}
                tabBarExtraContent={
                    <div className='market__pair'>
                        <div className='search-coin'>
                            <div className='search-coin__icon'>
                                <SearchIcon />
                            </div>
                            <input
                                className='search-coin__input'
                                type='text'
                                placeholder={translate(
                                    'page.marketsLists.input.search.placeholder',
                                )}
                                onChange={e => handleSearchMarket(e.target.value)}
                            />
                        </div>
                    </div>
                }
            >
                <div className='market__pair'>{renderALTSmarkets()}</div>
                <TabPane tab={translate('page.marketsLists.tab.favorites')} key={TabKey.FAVORITES}>
                    <MarketTable columns={columns} data={favoriteMarkets} />
                </TabPane>
                <TabPane tab={translate('page.marketsLists.tab.spotMarkets')} key={TabKey.SPOT}>
                    <MarketTable columns={columns} data={formattedMarkets} />
                </TabPane>
            </Tab>
        </div>
    );
};

const MarketsList = React.memo(MarketsListComponent);
export default MarketsList;
