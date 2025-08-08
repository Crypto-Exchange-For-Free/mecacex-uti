import classNames from 'classnames';
import { Decimal } from 'components';
import OrderTag from 'components/OrderTag';
import ProgressBar from 'components/ProgressBar/ProgressBar';
import { localeDate } from 'helpers';
import { selectMarkets } from 'modules';
import { OrderCommon } from 'modules/types';
import * as React from 'react';
import { useIntl } from 'react-intl';
import { useSelector } from 'react-redux';

interface TradeTabOrderItemProps {
    order: OrderCommon;
    handleCancel: (id: number) => () => void;
}
const TradeTabOrderItem = (props: TradeTabOrderItemProps) => {
    const { order } = props;
    const intl = useIntl();
    const markets = useSelector(selectMarkets);

    const getOrderType = (side: string, type: string) => {
        if (!side || !type) {
            return '';
        }

        return intl.formatMessage({ id: `page.mobile.orders.header.orderType.${side}.${type}` });
    };

    const currentMarket = (markets.length && markets.find(m => m.id === order.market)) || {
        name: '',
        price_precision: 0,
        amount_precision: 0,
    };
    const marketName = currentMarket ? currentMarket.name : order.market;
    const orderType = getOrderType(order.side, String(order.ord_type));
    const filled = ((Number(order.executed_volume) / Number(order.origin_volume)) * 100).toFixed(2);
    const actualPrice =
        order.ord_type === 'market' || order.state === 'done' ? order.avg_price : order.price;
    const [orderDate, orderTime] = localeDate(
        order.updated_at ? order.updated_at : order.created_at,
        'fullDate',
    ).split(' ');

    const getOrderStatus = (state: string) => {
        switch (state) {
            case 'wait':
                return intl.formatMessage({ id: 'page.mobile.orders.header.cancel' });
            case 'done':
                return intl.formatMessage({ id: 'page.body.openOrders.content.status.done' });
            case 'cancel':
                return intl.formatMessage({ id: 'page.body.openOrders.content.status.cancel' });
            default:
                return state;
        }
    };

    const isWaiting = order.state === 'wait';
    const statusOrderClassName = classNames('td-mobile-cpn-orders-item__row__button', {
        'td-mobile-cpn-orders-item__row__button--waiting': isWaiting,
        'td-mobile-cpn-orders-item__row__button--done': order.state === 'done',
        'td-mobile-cpn-orders-item__row__button--cancel': order.state === 'cancel',
    });

    return (
        <div className='td-mobile-cpn-orders-item'>
            <div className='td-mobile-cpn-orders-item__row'>
                <div className='td-mobile-cpn-orders-item__row__block flex-column'>
                    <div className='td-mobile-cpn-orders-item__row__block__market'>
                        <span className='mr-2'>{marketName}</span>
                        <OrderTag type={order.side}> {orderType} </OrderTag>
                    </div>

                    <div className='td-mobile-cpn-orders-item__row__block__time'>
                        <span>{orderDate}</span>|<span>{orderTime}</span>
                    </div>
                </div>
                <div className='td-mobile-cpn-orders-item__row__block'>
                    <div
                        className={statusOrderClassName}
                        onClick={props.handleCancel(Number(order.id))}
                    >
                        <span>{getOrderStatus(order.state)}</span>
                    </div>
                </div>
            </div>
            <div className='td-mobile-cpn-orders-item__row'>
                <div className='td-mobile-cpn-orders-item__row__block'>
                    <span>{intl.formatMessage({ id: 'page.mobile.orders.header.amount' })}</span>
                    <span className='td-mobile-cpn-orders-item__row__block__value'>
                        <Decimal fixed={currentMarket.amount_precision}>
                            {order.origin_volume}
                        </Decimal>
                    </span>
                </div>
                <div className='td-mobile-cpn-orders-item__row__block'>
                    <span>{intl.formatMessage({ id: 'page.mobile.orders.header.price' })}</span>
                    <span className='td-mobile-cpn-orders-item__row__block__value'>
                        <Decimal fixed={currentMarket.price_precision}>{actualPrice}</Decimal>
                    </span>
                </div>
                <div className='td-mobile-cpn-orders-item__row__block col-6 p-0'>
                    <span>
                        {intl.formatMessage({ id: 'page.mobile.orders.header.filled' })} {filled}%
                        {Number(filled) < 100 && '...'}
                    </span>
                    <div className='td-mobile-cpn-orders-item__row__block__value'>
                        <ProgressBar percent={filled} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TradeTabOrderItem;
