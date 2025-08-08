import AppTabs from 'components/AppTabs';
import { useTranslate } from 'hooks/useTranslate';
import { isEqual } from 'lodash';
import { ordersCancelAllFetch, selectCurrentMarket, selectOpenOrdersList } from 'modules';
import { TabsProps } from 'rc-tabs';
import * as React from 'react';
import { FormattedMessage } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { OpenOrders } from './OpenOrders';
import { OrderHistoryList } from './OrderHistoryList';
import { OrderHistoryStyle } from './styles';
import { TradeHistoryList } from './TradeHistoryList';

enum TabKey {
    OPEN = 'openOrders',
    ORDER = 'orderHistory',
    TRADE = 'tradeHistory',
}
// tslint:disable-next-line: no-empty-interface
interface OrderHistoryProps {}

const TradingOrderHistory: React.FC<OrderHistoryProps> = ({}) => {
    const translate = useTranslate();
    const dispatch = useDispatch();
    const currentMarket = useSelector(selectCurrentMarket, isEqual);
    const list = useSelector(selectOpenOrdersList);

    const totalOpenOrders = list?.filter(order => order.market === currentMarket?.id).length || 0;
    const [tabKeyActiveState, setTabKeyActiveState] = React.useState<TabKey>(TabKey.OPEN);

    const tradingHistoryLabel = translate('page.body.trade.header.tradeHistory');

    const tabsInfo = [
        {
            label: `${translate('page.body.trade.header.openOrders')} (${totalOpenOrders})`,
            content: <OpenOrders marketName={currentMarket?.name || 'loading...'} />,
            value: 'openOrders',
        },
        {
            label: translate('page.body.trade.header.orderHistory'),
            content: <OrderHistoryList marketName={currentMarket?.name || 'loading...'} />,
            value: 'orderHistory',
        },
        {
            label: tradingHistoryLabel,
            content: <TradeHistoryList marketName={currentMarket?.name || 'loading...'} />,
            value: 'tradeHistory',
        },
    ];

    const handleOnchangeTab: TabsProps['onChange'] = key => {
        setTabKeyActiveState(key as TabKey);
    };

    const handleCancelAll = () => {
        currentMarket && dispatch(ordersCancelAllFetch({ market: currentMarket.id }));
    };

    const visibleCancelAll = tabKeyActiveState != TabKey.TRADE && totalOpenOrders > 0;
    return (
        <OrderHistoryStyle>
            <AppTabs
                className='rc-tabs'
                defaultActiveKey='1'
                tabList={tabsInfo}
                onChange={handleOnchangeTab}
                tabBarExtraContent={
                    visibleCancelAll && (
                        <span className='td-open-orders-tabs__cancel' onClick={handleCancelAll}>
                            <FormattedMessage id='page.body.openOrders.header.button.cancelAll' />
                        </span>
                    )
                }
            />
        </OrderHistoryStyle>
    );
};

export default React.memo(TradingOrderHistory);
