import { EmptyData } from 'components';
import AppTabs from 'components/AppTabs';
import { useUserOrdersHistoryFetch } from 'hooks';
import {
    ordersCancelAllFetch,
    ordersHistoryCancelFetch,
    selectOrdersHistory,
    selectShouldFetchCancelAll,
    selectShouldFetchCancelSingle,
} from 'modules';
import * as React from 'react';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import TradeTabOrderItem from '../components/TradeTabOrderItem';

const userOrdersHistoryTabs = ['open', 'all'];

const TradeTabOrderHistory: React.FC = () => {
    const [currentTabIndex, setCurrentTabIndex] = React.useState(0);
    const dispatch = useDispatch();
    const intl = useIntl();
    const orders = useSelector(selectOrdersHistory);
    const shouldFetchCancelAll = useSelector(selectShouldFetchCancelAll);
    const shouldFetchCancelSingle = useSelector(selectShouldFetchCancelSingle);
    const filteredOrders = React.useMemo(() => {
        const waitStatus = ['wait', 'pending'];
        if (currentTabIndex === 0) {
            return orders.filter(o => waitStatus.includes(o.state));
        }
        return orders.filter(o => !waitStatus.includes(o.state));
    }, [orders, currentTabIndex]);

    useUserOrdersHistoryFetch(0, userOrdersHistoryTabs[currentTabIndex], 25);

    const handleCancelAllOrders = () => {
        if (shouldFetchCancelAll) {
            dispatch(ordersCancelAllFetch());
        }
    };

    const handleCancelSingleOrder = (id: number) => () => {
        if (shouldFetchCancelAll && shouldFetchCancelSingle) {
            dispatch(
                ordersHistoryCancelFetch({
                    id,
                    type: userOrdersHistoryTabs[currentTabIndex],
                    list: filteredOrders,
                }),
            );
        }
    };

    const renderOptionalHead = () => (
        <div className='mobile-trading-orders__head mr-2' onClick={handleCancelAllOrders}>
            <span>{intl.formatMessage({ id: 'page.mobile.orders.cancelAll' })}</span>
        </div>
    );

    const renderTab = (tabIndex: number) => (
        <div key={tabIndex} className='td-mobile-cpn-orders__content'>
            {filteredOrders.length ? (
                filteredOrders.map(order => (
                    <TradeTabOrderItem
                        key={order.id}
                        order={order}
                        handleCancel={handleCancelSingleOrder}
                    />
                ))
            ) : (
                <EmptyData />
            )}
        </div>
    );

    const TAB_LIST_INFO = [
        {
            content: currentTabIndex === 0 ? renderTab(currentTabIndex) : null,
            label: intl.formatMessage({ id: 'page.mobile.orders.tabs.open' }),
            value: '0',
        },
        {
            content: currentTabIndex === 1 ? renderTab(currentTabIndex) : null,
            label: intl.formatMessage({ id: 'page.mobile.orders.tabs.all' }),
            value: '1',
        },
    ];

    return (
        <div className='mobile-trading-orders'>
            <AppTabs
                tabList={TAB_LIST_INFO}
                className='mobile-trading-orders__tabs'
                tabBarExtraContent={renderOptionalHead()}
                defaultActiveKey='0'
                onChange={key => setCurrentTabIndex(Number(key))}
            />
        </div>
    );
};

export default TradeTabOrderHistory;
