import { selectCurrentMarket } from 'modules';
import React, { useEffect } from 'react';
import isEqual from 'react-fast-compare';
import { useDispatch, useSelector } from 'react-redux';
import AppTabs, { AppTabsProps } from 'components/AppTabs';
import { RecentTradesMarket } from 'containers/TradingTradeHistory/Market';
import { useDepthFetch, useMarketsFetch, useMarketsTickersFetch } from 'hooks';
import useDeepEffect from 'hooks/useDeepEffect';
import { NewOrderBook } from 'mobile/components';
import { useParams } from 'react-router';
import appRouter from 'routes/AppRoute';
import NewOrder from './containers/NewOrder';
import TradeInfo from './containers/TradeInfo';
import TradingTab from './containers/TradingTab';
import { OrderSide } from 'modules/types';
import { fetchMemeMarketList } from 'modules/plugins/markettime/actions';

export enum TabType {
    TRADING = 'trading',
    ORDERS = 'orders',
    TRADES = 'trades',
}
const MobileTradingScreen: React.FC = () => {
    const params = useParams<{
        market: string;
    }>();
    const dispatch = useDispatch();
    useMarketsFetch();
    useMarketsTickersFetch();
    useDepthFetch();
    useEffect(()=> {
        dispatch( fetchMemeMarketList())
    }, [])

    const [currentTab, setCurrentTab] = React.useState(TabType.ORDERS);
    const [orderSideSelected, setOrderSideSelected] = React.useState<OrderSide>();

    const market = useSelector(selectCurrentMarket, isEqual);

    const tabs = [
        {
            label: 'Orderbook',
            content: <NewOrderBook horizontal setShowOrderSideSelected={setOrderSideSelected} />,
            value: TabType.ORDERS,
        },
        {
            label: 'Chart',
            content: <TradingTab />,
            value: TabType.TRADING,
        },
        {
            label: 'Market History',
            content: <RecentTradesMarket />,
            value: TabType.TRADES,
        },
    ];

    useDeepEffect(() => {
        if (!params.market) {
            if (market && params.market !== market.id) {
                appRouter.redirectToTrading(market.id, true);
            }
        }
    }, [params.market]);

    const onChangeActiveTab: AppTabsProps['onChange'] = tab => {
        setCurrentTab(tab as TabType);
    };

    return (
        <>
            <div className='td-mobile-screen-trading trading-mobile-screen'>
                <div className='td-mobile-screen-trading__main-content'>
                    <TradeInfo />
                </div>
                <AppTabs
                    tabList={tabs}
                    defaultActiveKey={currentTab}
                    onChange={onChangeActiveTab}
                    activeKey={currentTab}
                    className='trading-mobile-screen__tabs'
                />
                <NewOrder
                    orderSideSelected={orderSideSelected}
                    setShowOrderSideSelected={setOrderSideSelected}
                />
            </div>
        </>
    );
};

export default MobileTradingScreen;
