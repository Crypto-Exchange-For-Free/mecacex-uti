import DeleteIcon from 'assets/icons/DeleteIcon';
import { Decimal } from 'components';
import { formatNumber, localeDate, setTradeColor } from 'helpers';
import { useTranslate } from 'hooks/useTranslate';
import {
    openOrdersCancelFetch,
    selectCurrentMarket,
    selectOpenOrdersList,
    selectUserLoggedIn,
    userOpenOrdersFetch,
} from 'modules';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { OpenOrdersStyle } from './styles';
import { TableOrder } from './TableOrder';

// tslint:disable-next-line: no-empty-interface
interface OpenOrderProps {
    marketName: string;
}

export const OpenOrders: React.FC<OpenOrderProps> = ({ marketName }) => {
    const dispatch = useDispatch();
    const userLoggedIn = useSelector(selectUserLoggedIn);
    const currentMarket = useSelector(selectCurrentMarket);
    const list = useSelector(selectOpenOrdersList);
    const translate = useTranslate();

    const handleCancel = (index: number) => {
        const orderToDelete = list[index];
        dispatch(openOrdersCancelFetch({ order: orderToDelete, list }));
    };
    React.useEffect(() => {
        if (userLoggedIn && currentMarket) {
            dispatch(userOpenOrdersFetch({ marketId: currentMarket.id }));
        }
    }, [currentMarket, userLoggedIn]);

    // const getType = (side: string, orderType: string) => {
    // 	if (!side || !orderType) {
    // 		return '';
    // 	}

    // 	return intl.formatMessage({ id: `page.body.openOrders.header.orderType.${side}.${orderType}` });
    // };

    const renderHeaders = () => {
        const currentAskUnit = currentMarket ? ` (${currentMarket.base_unit.toUpperCase()})` : '';
        const currentBidUnit = currentMarket ? ` (${currentMarket.quote_unit.toUpperCase()})` : '';

        return [
            translate('page.body.trade.header.openOrders.content.date'),
            translate('page.body.marketsTable.header.pair'),
            translate('page.orderOpen.filter.type'),
            translate('page.orderOpen.filter.side'),
            translate('page.body.trade.header.openOrders.content.price').concat(currentBidUnit),
            translate('page.body.trade.header.openOrders.content.amount').concat(currentAskUnit),
            translate('page.body.trade.header.openOrders.content.total').concat(currentBidUnit),
            translate('page.body.trade.header.openOrders.content.filled'),
            '',
        ];
    };

    const renderData = () => {
        return list
            .filter(item => item.market === currentMarket?.id)
            .map((item, i) => {
                const {
                    id,
                    price,
                    created_at,
                    remaining_volume,
                    origin_volume,
                    side,
                    ord_type,
                } = item;
                const executedVolume = Number(origin_volume) - Number(remaining_volume);
                const remainingAmount = Number(remaining_volume);
                const total = Number(origin_volume) * Number(price);
                const filled = ((executedVolume / Number(origin_volume)) * 100).toFixed(2);
                const priceFixed = currentMarket ? currentMarket.price_precision : 0;
                const amountFixed = currentMarket ? currentMarket.amount_precision : 0;
                // const orderType = getType(side, ord_type ? ord_type : '');

                return [
                    localeDate(created_at, 'fullDate'),
                    <span style={{ color: setTradeColor(side).color }} key={id}>
                        {marketName}
                    </span>,
                    <span style={{ color: setTradeColor(side).color }} key={id}>
                        {ord_type}
                    </span>,
                    <span style={{ color: setTradeColor(side).color }} key={id}>
                        {side}
                    </span>,
                    <span style={{ color: setTradeColor(side).color }} key={id}>
                        {Decimal.formatRemoveZero(price, priceFixed)}
                    </span>,
                    <span style={{ color: setTradeColor(side).color }} key={id}>
                        {formatNumber(Decimal.formatRemoveZero(remainingAmount, amountFixed))}
                    </span>,
                    <span style={{ color: setTradeColor(side).color }} key={id}>
                        {formatNumber(Decimal.formatRemoveZero(total, amountFixed))}
                    </span>,
                    <span style={{ color: setTradeColor(side).color }} key={id}>
                        {filled}%
                    </span>,
                    <DeleteIcon height={15} width={15} onClick={() => handleCancel(i)} />,
                ];
            });
    };

    return (
        <OpenOrdersStyle>
            <TableOrder headersKeys={renderHeaders()} data={renderData()} />
        </OpenOrdersStyle>
    );
};
