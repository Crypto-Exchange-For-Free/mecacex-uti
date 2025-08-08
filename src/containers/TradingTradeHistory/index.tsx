import AppTabs from 'components/AppTabs';
import { useTranslate } from 'hooks/useTranslate';
import { resetHistory, selectUserLoggedIn } from 'modules';
import * as React from 'react';
import isEqual from 'react-fast-compare';
import { useDispatch, useSelector } from 'react-redux';
import { RecentTradesMarket } from './Market';
import { MarketHistory } from './styles';
import { RecentTradesYours } from './Yours';

enum TabKey {
    MARKET = 'marketTrade',
    RECENT = 'yoursTrade',
}
const TradingTradeHistoryContainer: React.FC = () => {
    const translate = useTranslate();
    const dispatch = useDispatch();
    const userLoggedIn = useSelector(selectUserLoggedIn, isEqual);

    React.useEffect(() => {
        return () => {
            dispatch(resetHistory());
        };
    }, []);

    const getTabListInfo = () => {
        const result = [
            {
                label: translate('page.body.trade.tab.marketTrades'),
                content: <RecentTradesMarket />,
                value: TabKey.MARKET,
            },
        ];

        // if (userLoggedIn) {
        //     result.push({
        //         label: translate('page.body.trade.tab.myTrades'),
        //         content: <RecentTradesYours />,
        //         value: TabKey.RECENT,
        //     });
        // }

        return result;
    };

    const renderTabs = (tabsInfo: ReturnType<typeof getTabListInfo>) => {
        return <AppTabs defaultActiveKey={TabKey.MARKET} tabList={tabsInfo} />;
    };

    return (
        <MarketHistory className='td-markets-history-list-container'>
            {renderTabs(getTabListInfo())}
        </MarketHistory>
    );
};

export const TradingTradeHistory = React.memo(TradingTradeHistoryContainer);
