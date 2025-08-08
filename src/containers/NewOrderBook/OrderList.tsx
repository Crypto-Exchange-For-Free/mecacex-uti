import classNames from 'classnames';
import { EmptyData } from 'components/EmptyData';
import Precision from 'enums/Precision';
import { accumulateVolume, formatNumber } from 'helpers';
import { formatNumberStandard } from 'helpers/formatNumberStandard';
import { useTranslate } from 'hooks/useTranslate';
import { get, isEqual } from 'lodash';
import { Decimal } from 'mobile/components';
import {
    selectCurrentMarket,
    selectCurrentPrice,
    selectDepthAsks,
    selectDepthBids,
    setCurrentAmount,
    setCurrentPrice,
    setOrderType,
} from 'modules';
import React from 'react';
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';

interface OrderListProps {
    pricePrecision?: number;
    type: 'bids' | 'asks';
}
const OrderList = (props: OrderListProps) => {
    const { pricePrecision, type } = props;
    const dispatch = useDispatch();
    const translate = useTranslate();
    const data = useSelector(type === 'asks' ? selectDepthAsks : selectDepthBids);
    const currentMarket = useSelector(selectCurrentMarket, isEqual);
    const currentPrice = useSelector(selectCurrentPrice);
    const [orderHover, setOrderHover] = React.useState<number>();

    const handleOnSelect = React.useCallback(
        (index: string, total: number) => {
            const priceToSet = data[Number(index)] && Number(data[Number(index)][0]);
            if (currentPrice !== priceToSet && currentMarket) {
                dispatch(setCurrentPrice(priceToSet));
                dispatch(
                    setCurrentAmount(
                        Decimal.formatRemoveZero(total, currentMarket.amount_precision),
                    ),
                );
                dispatch(setOrderType(type == 'asks' ? 'sell' : 'buy'));
            }
        },
        [data, currentPrice, dispatch],
    );

    const quoteUnit = get(currentMarket, 'quote_unit', '').toUpperCase();
    const baseUnit = get(currentMarket, 'base_unit', '').toUpperCase();

    const renderTooltip = (item: (string | number)[], index, amount) => {
        amount = Decimal.formatRemoveZero(
            amount,
            currentMarket?.amount_precision || Precision.DEFAULT,
        );

        const priceLabel = `${translate('page.body.trading.header.orderBook.header.title.price')}${
            currentMarket ? `(${quoteUnit})` : ''
        }`;
        const AmountLabel = `${translate(
            'page.body.trading.header.orderBook.header.title.amount',
        )}${currentMarket ? `(${baseUnit})` : ''}`;
        return (
            <Tooltip id={`order-book-item-bid-${index}`} className='cnt-order-book-tr__tooltip'>
                <div className='cnt-order-book-tr__tooltip__content'>
                    <div>
                        <span>{priceLabel}</span>
                        {formatNumber(item[0])}
                    </div>
                    <div>
                        <span>{AmountLabel}</span>
                        {formatNumber(amount)}
                    </div>
                </div>
            </Tooltip>
        );
    };
    if (data.length > 0) {
        const total = accumulateVolume(data);

        return (
            <>
                {data.map((item, i) => {
                    const maxVolume = Math.max(...data.map(a => Number(a[1])));
                    const priceFixed = currentMarket ? currentMarket.price_precision : 0;
                    const amountFixed = currentMarket ? currentMarket.amount_precision : 0;
                    const [price, volume] = item;
                    const priceDisplay = Decimal.formatRemoveZero(price, priceFixed);
                    const volumeDisplay = formatNumberStandard({
                        precision: amountFixed,
                        value: +volume,
                        milestone: 10_000_000,
                    });
                    const totalDisplay = Decimal.formatRemoveZero(+price * +volume, priceFixed);
                    const percent = Number(
                        (Number(volume) / (maxVolume / 100)).toFixed(Precision.TWO),
                    );

                    const priceClassName =
                        type === 'bids'
                            ? 'td-order-book-item__positive'
                            : 'td-order-book-item__negative';

                    const percentClassName =
                        type === 'asks'
                            ? 'cnt-order-book-tr__show-percent-left'
                            : 'cnt-order-book-tr__show-percent-right';

                    const rowClassName = classNames('cnt-order-book-tr', {
                        active: orderHover && i < orderHover,
                    });
                    return (
                        <React.Fragment key={i}>
                            <OverlayTrigger
                                key={i}
                                placement='left'
                                overlay={renderTooltip(item, i, total[i])}
                            >
                                <tr
                                    className={rowClassName}
                                    onMouseEnter={() => {
                                        setOrderHover(i);
                                    }}
                                    onMouseLeave={() => {
                                        setOrderHover(undefined);
                                    }}
                                    onClick={() => handleOnSelect(i.toString(), total[i])}
                                >
                                    <td dir='ltr' className={priceClassName}>
                                        {formatNumber(priceDisplay, {
                                            precision: pricePrecision,
                                        })}
                                    </td>
                                    <td dir='ltr'>{formatNumber(volumeDisplay)}</td>
                                    <td dir='ltr' className='text-right'>
                                        {formatNumber(totalDisplay)}
                                    </td>
                                    <td
                                        className={percentClassName}
                                        style={{ width: `${percent || 0}%` }}
                                    ></td>
                                </tr>
                            </OverlayTrigger>
                        </React.Fragment>
                    );
                })}
            </>
        );
    }

    return (
        <tr>
            <td className='td-order-book-table__empty_data text-center' style={{ width: '100%' }}>
                <EmptyData />
            </td>
        </tr>
    );
};

export default React.memo(OrderList);
