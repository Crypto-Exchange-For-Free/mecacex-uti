import { localeDate, setTradeColor } from 'helpers';
import {
    PrivateTrade,
    historyAllFetch,
    resetOrdersHistory,
    selectCurrentMarket,
    selectCurrentPage,
    selectHistory,
    selectHistoryLoading,
    selectUserLoggedIn,
} from 'modules';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { OrderHistoryListStyle } from './styles';
import { TableOrder } from './TableOrder';
import { useTranslate } from 'hooks/useTranslate';

// tslint:disable-next-line: no-empty-interface
interface OrderHistoryListProps {
    marketName: string;
}

const LIMIT = 10;
export const TradeHistoryList: React.FC<OrderHistoryListProps> = ({ marketName }) => {
    const dispatch = useDispatch();
    const translate = useTranslate();

    const userLoggedIn = useSelector(selectUserLoggedIn);
    const currentMarket = useSelector(selectCurrentMarket);
    const list = (useSelector(selectHistory) as unknown) as PrivateTrade[];
    const handleHistoryFetch = (page: number) => {
        dispatch(historyAllFetch({ page, type: 'trades', limit: LIMIT, maxFetch: 5 }));
    };
    React.useEffect(() => {
        if (userLoggedIn && currentMarket) {
            handleHistoryFetch(1);
        }

        return () => {
            dispatch(resetOrdersHistory());
        };
    }, [currentMarket, userLoggedIn]);

    const dataRender = list.filter(item => item.market == currentMarket?.id);

    const elemList = dataRender.map(item => {
        const color = setTradeColor(item.taker_type).color;
        return [
            localeDate(item.created_at, 'fullDate'),
            <span style={{ color }} key={item.id}>
                {item.id}
            </span>,
            <span style={{ color }} key={item.id}>
                {item.order_id}
            </span>,
            <span style={{ color }} key={item.id}>
                {item.taker_type}
            </span>,
            <span style={{ color }} key={item.id}>
                {marketName}
            </span>,
            <span style={{ color }} key={item.id}>
                {item.amount}
            </span>,
            <span style={{ color }} key={item.id}>
                {item.price}
            </span>,
            <span style={{ color }} key={item.id}>
                {item.total}
            </span>,
            '',
        ];
    });

    const headers = React.useMemo(
        () => [
            translate('page.body.trade.header.orderHistory.table.header.createdAt'),
            translate('page.body.trade.header.orderHistory.table.header.tradeId'),
            translate('page.body.trade.header.orderHistory.table.header.OrderId'),
            translate('page.orderOpen.filter.side'),
            translate('page.body.trade.header.orderHistory.table.header.marketName'),
            translate('page.body.trade.header.orderHistory.table.header.amount'),
            translate('page.body.trade.header.orderHistory.table.header.price'),
            translate('page.body.trade.header.orderHistory.table.header.total'),
            '',
        ],
        [],
    );

    return (
        <OrderHistoryListStyle>
            <TableOrder data={elemList} headersKeys={headers} />
        </OrderHistoryListStyle>
    );
};
