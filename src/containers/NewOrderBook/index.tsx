import downSvg from 'assets/images/trading/down.svg';
import {
    OrderBookBuySvg,
    OrderBookSellSvg,
    OrderBookSvg,
} from 'assets/images/trading/OrderBookSvg';
import upSvg from 'assets/images/trading/up.svg';
import classNames from 'classnames';
import { ConvertUsd, Decimal } from 'components';
import AppSelect, { AppOptions } from 'components/AppSelect/AppSelect';
import Precision from 'enums/Precision';
import { formatNumber } from 'helpers';
import { useOrderBookFetch } from 'hooks';
import { useTranslate } from 'hooks/useTranslate';
import get from 'lodash/get';
import millify from 'millify';
import {
    Market,
    selectCurrentMarket,
    selectCurrentPrice,
    selectDepthAsks,
    selectDepthBids,
    selectMarketTickers,
    setCurrentAmount,
    setCurrentPrice,
    setOrderType,
    Ticker,
} from 'modules';
import * as React from 'react';
import { Col, OverlayTrigger, Row, Tooltip } from 'react-bootstrap';
import isEqual from 'react-fast-compare';
import { useDispatch, useSelector } from 'react-redux';
import OrderList from './OrderList';
const defaultTicker = {
    amount: 0,
    low: 0,
    last: 0,
    high: 0,
    volume: 0,
    price_change_percent: '+0.00%',
};
//TODO: SHOULD BE REMOVE COMMENT FUNCTION DON'T USE, WHEN NEW ORDERBOOK WORK SMOOTH
const OrderBookContainer = props => {
    useOrderBookFetch();
    const translate = useTranslate();
    const dispatch = useDispatch();
    const [tabState, setTabState] = React.useState<'all' | 'buy' | 'sell'>('all');
    const [width, setWidth] = React.useState(0);
    const orderRef = React.useRef<HTMLDivElement>(null);

    const bids = useSelector(selectDepthBids);
    const asks = useSelector(selectDepthAsks);
    const currentMarket = useSelector(selectCurrentMarket, isEqual);
    const currentPrice = useSelector(selectCurrentPrice, isEqual);

    const marketTickers = useSelector(selectMarketTickers, isEqual);
    const [pricePrecision, setPricePrecision] = React.useState(currentMarket?.price_precision);

    const getTickerValue = React.useCallback(
        (cMarket: Market, tickers: { [key: string]: Ticker }) => {
            return tickers[cMarket.id] || defaultTicker;
        },
        [],
    );

    React.useEffect(() => {
        if (currentMarket?.price_precision) setPricePrecision(currentMarket?.price_precision);
    }, [currentMarket?.price_precision]);
    // eslint-disable-next-line
    React.useEffect(() => {
        const { current } = orderRef;
        if (current && current.clientWidth !== width) {
            setWidth(current.clientWidth);
        }
    });

    const currentTicker = currentMarket && getTickerValue(currentMarket, marketTickers);
    const quoteUnit = get(currentMarket, 'quote_unit', '').toUpperCase();
    const baseUnit = get(currentMarket, 'base_unit', '').toUpperCase();

    const priceLabel = `${translate({
        id: 'page.body.trading.header.orderBook.header.title.price',
    })}${currentMarket ? `(${quoteUnit})` : ''}`;
    const AmountLabel = `${translate({
        id: 'page.body.trading.header.orderBook.header.title.amount',
    })}${currentMarket ? `(${baseUnit})` : ''}`;
    // const sumLabel = `${translate({
    //     id: 'page.body.trading.header.orderBook.header.title.sum',
    // })}${currentMarket ? `(${quoteUnit})` : ''}`;
    const renderOrderBook = React.useCallback(
        (array: string[][], side: string, currentM?: Market) => {
            // tslint:disable-next-line: no-shadowed-variable
            const maxVolume = Math.max(...array.map(a => Number(a[1])));
            const priceFixed = currentM ? currentM.price_precision : 0;
            const amountFixed = currentM ? currentM.amount_precision : 0;

            return array.map((item, i) => {
                const [price, volume] = item;

                const volumnCustom =
                    +volume > 10000000
                        ? millify(+volume, {
                              precision: 2,
                          })
                        : Decimal.formatRemoveZero(volume, amountFixed);

                return [
                    Decimal.formatRemoveZero(price, priceFixed),
                    volumnCustom,
                    //sum
                    Decimal.formatRemoveZero(+price * +volume, priceFixed),
                    //percent
                    Number((Number(volume) / (maxVolume / 100)).toFixed(Precision.TWO)),
                ];
            });
        },
        [pricePrecision],
    );

    // const handleOnSelectBids = React.useCallback(
    //     (index: string, total: number) => {
    //         const priceToSet = bids[Number(index)] && Number(bids[Number(index)][0]);
    //         if (currentPrice !== priceToSet && currentMarket) {
    //             dispatch(setCurrentPrice(priceToSet));
    //             dispatch(
    //                 setCurrentAmount(
    //                     Decimal.formatRemoveZero(total, currentMarket.amount_precision),
    //                 ),
    //             );
    //             dispatch(setOrderType('buy'));
    //         }
    //     },
    //     [bids, currentPrice, dispatch],
    // );

    const handleOnSelectAsks = React.useCallback(
        (index: string, total: number) => {
            const priceToSet = asks[Number(index)] && Number(asks[Number(index)][0]);
            if (currentPrice !== priceToSet && currentMarket) {
                dispatch(setCurrentPrice(priceToSet));
                dispatch(
                    setCurrentAmount(
                        Decimal.formatRemoveZero(total, currentMarket.amount_precision),
                    ),
                );
                dispatch(setOrderType('sell'));
            }
        },
        [currentPrice, dispatch, asks],
    );

    const arrAsksElm = React.useMemo(() => {
        return renderOrderBook(asks, 'asks', currentMarket);
    }, [asks, currentMarket, renderOrderBook]);

    const arrBidsElm = React.useMemo(() => {
        return renderOrderBook(bids, 'bids', currentMarket);
    }, [renderOrderBook, bids, currentMarket]);
    // const noDataElm = (
    //     <tr>
    //         <td className='td-order-book-table__empty_data text-center' style={{ width: '100%' }}>
    //             <EmptyData />
    //         </td>
    //     </tr>
    // );

    const renderTooltip = (item: (string | number)[], index, amount) => {
        amount = Decimal.formatRemoveZero(
            amount,
            currentMarket?.amount_precision || Precision.DEFAULT,
        );
        return (
            <Tooltip id={`order-book-item-bid-${index}`}>
                <div className='cnt-order-book-tr__tooltip'>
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
    // const getBidsElm = React.useCallback(() => {
    //     if (arrBidsElm.length > 0) {
    //         const total = accumulateVolume(bids);

    //         return arrBidsElm.map((item, i) => {
    //             return (
    //                 <>
    //                     <OverlayTrigger
    //                         key={i}
    //                         placement='left'
    //                         overlay={renderTooltip(item, i, total[i])}
    //                     >
    //                         <tr
    //                             className='cnt-order-book-tr'
    //                             key={i}
    //                             onClick={() => handleOnSelectBids(i.toString(), total[i])}
    //                         >
    //                             <td dir='ltr' className='td-order-book-item__positive'>
    //                                 {formatNumber(item[0], {
    //                                     precision: pricePrecision,
    //                                 })}
    //                             </td>
    //                             <td dir='ltr'>{formatNumber(item[1])}</td>
    //                             <td dir='ltr' className='text-right'>
    //                                 {formatNumber(item[2])}
    //                             </td>
    //                             <td
    //                                 className='cnt-order-book-tr__show-percent-right'
    //                                 style={{ width: `${(item[3] as number) || 0}%` }}
    //                             ></td>
    //                         </tr>
    //                     </OverlayTrigger>
    //                 </>
    //             );
    //         });
    //     }

    //     return noDataElm;
    // }, [currentMarket, bids, arrBidsElm]);

    const sumBids = React.useMemo(() => {
        if (arrBidsElm.length > 0) {
            return arrBidsElm.reduce((prev, current) => {
                return Number(prev) + Number(current[2]);
            }, 0);
        }

        return 0;
    }, [currentMarket, bids]);

    const sumAsks = React.useMemo(() => {
        if (arrAsksElm.length > 0) {
            return arrAsksElm.reduce((prev, current) => {
                return Number(prev) + Number(current[2]);
            }, 0);
        }

        return 0;
    }, [currentMarket, asks]);

    const overviewInfo = React.useMemo(() => {
        const total = sumBids + sumAsks;
        const percentAskFloat = Number((sumAsks * 100) / total).toFixed(Precision.TWO);
        return {
            percentAsk: `${percentAskFloat}%`,
            percentBids: `${(100 - Number(percentAskFloat)).toFixed(Precision.TWO)}%`,
            percentAskFloat: Number(percentAskFloat),
        };
    }, [sumBids, sumAsks]);
    // const getAsksElm = React.useCallback(() => {
    //     if (arrAsksElm.length > 0) {
    //         const total = accumulateVolume(asks);

    //         return arrAsksElm.map((item, i) => {
    //             return (
    //                 <>
    //                     <OverlayTrigger
    //                         key={i}
    //                         placement='left'
    //                         overlay={renderTooltip(item, i, total[i])}
    //                     >
    //                         <tr
    //                             className='cnt-order-book-tr'
    //                             key={i}
    //                             onClick={() => handleOnSelectAsks(i.toString(), total[i])}
    //                         >
    //                             <td dir='ltr' className='td-order-book-item__negative'>
    //                                 {/* price */}
    //                                 {formatNumber(item[0], {
    //                                     precision: pricePrecision,
    //                                 })}
    //                             </td>
    //                             <td dir='ltr'>{formatNumber(item[1])}</td>

    //                             <td dir='ltr' className='text-right'>
    //                                 {formatNumber(item[2])}
    //                             </td>
    //                             <td
    //                                 className='cnt-order-book-tr__show-percent-left'
    //                                 style={{ width: `${(item[3] as number) || 0}%` }}
    //                             ></td>
    //                         </tr>
    //                     </OverlayTrigger>
    //                 </>
    //             );
    //         });
    //     }

    //     return noDataElm;
    // }, [currentMarket, asks, arrAsksElm]);

    const infoTabs: Array<{
        labelTooltip: string;
        key: typeof tabState;
        render: () => JSX.Element;
    }> = [
        {
            labelTooltip: 'Orders',
            key: 'all',
            render: () => (
                <OrderBookSvg
                    active={tabState === 'all'}
                    className='mr-2'
                    onClick={() => {
                        setTabState('all');
                    }}
                />
            ),
        },
        {
            labelTooltip: 'Buy',
            key: 'buy',
            render: () => (
                <OrderBookBuySvg
                    active={tabState === 'buy'}
                    className='mr-2'
                    onClick={() => {
                        setTabState('buy');
                    }}
                />
            ),
        },
        {
            labelTooltip: 'Sell',
            key: 'sell',
            render: () => (
                <OrderBookSellSvg
                    active={tabState === 'sell'}
                    className='mr-2'
                    onClick={() => {
                        setTabState('sell');
                    }}
                />
            ),
        },
    ];

    const elementTabs = infoTabs.map(({ key, labelTooltip, render }) => (
        <OverlayTrigger
            key={key}
            placement='bottom'
            overlay={
                <Tooltip className='td-order-book-tooltip' id='td-order-book-header-all'>
                    {labelTooltip}
                </Tooltip>
            }
        >
            {render()}
        </OverlayTrigger>
    ));

    const isPositive =
        currentMarket &&
        /\+/.test(
            currentMarket &&
                (marketTickers[currentMarket.id] || defaultTicker).price_change_percent,
        );
    const cls = isPositive ? 'positive' : 'negative';

    const classNameTable = classNames(
        'td-order-book-table',
        {
            'td-order-book-table--all': tabState === 'all',
        },
        {
            'td-order-book-table--orther': tabState !== 'all',
        },
    );

    const classNameTableReverse = classNameTable + ' td-reverse-table-body';

    const precisionOptions: AppOptions = React.useMemo(() => {
        return Array.from({
            length: currentMarket?.price_precision ?? 0,
        }).map((_, index) => {
            const decimal = 1 / Math.pow(10, index + 1);
            const label = formatNumber(decimal);

            const value = index + 1;
            return {
                label,
                value,
                className: 'select-precision-item',
            };
        });
    }, [currentMarket?.price_precision]);

    return (
        <div className='cnt-order-book'>
            <Row className='order-book-content'>
                <Col className='h-100 td-order-book-wrapper p-0' xs={12}>
                    <div className='td-order-book'>
                        <div className='td-order-book-header__title'>
                            <h3>
                                {translate({
                                    id: 'page.body.trading.header.orderBook.header.title',
                                })}
                            </h3>
                        </div>
                        <div className='td-order-book-header d-flex flex-wrap align-items-center justify-content-between'>
                            <AppSelect
                                className='select-precision'
                                value={pricePrecision}
                                options={precisionOptions}
                                onChange={value => {
                                    setPricePrecision(value as number);
                                }}
                            />
                            <div className='td-order-book-header-icon'>
                                <Col className='p-0 d-flex align-items-center'>{elementTabs}</Col>
                                <Col className='p-0 d-flex align-items-center'></Col>
                            </div>
                        </div>
                        <div className='td-order-book-tbheader'>
                            <div className='p-0'>
                                {`${translate({
                                    id: 'page.body.trading.header.orderBook.header.title.price',
                                })}${currentMarket ? `(${quoteUnit})` : ''}`}
                            </div>
                            <div className='p-0'>
                                {`${translate({
                                    id: 'page.body.trading.header.orderBook.header.title.amount',
                                })}${currentMarket ? `(${baseUnit})` : ''}`}
                            </div>
                            <div className='p-0 text-right'>
                                {`${translate({
                                    id: 'page.body.trading.header.orderBook.header.title.sum',
                                })}${currentMarket ? `(${quoteUnit})` : ''}`}
                            </div>
                        </div>
                        {tabState === 'all' || tabState === 'sell' ? (
                            <table className={classNameTableReverse}>
                                {/* <tbody>{getAsksElm()}</tbody> */}
                                <tbody>
                                    <OrderList type='asks' pricePrecision={pricePrecision} />
                                </tbody>
                            </table>
                        ) : null}
                        <div className='td-order-book-ticker d-flex'>
                            <Col
                                className={`p-0  td-order-book-ticker__last-price d-flex align-items-center td-order-book-item__${cls}`}
                                lg='auto'
                            >
                                {formatNumber(+get(currentTicker, 'last', 0), {
                                    isRemoveZero: true,
                                    precision: get(currentMarket, 'price_precision', 0),
                                })}
                                {cls === 'positive' ? (
                                    <img src={upSvg} alt='' />
                                ) : (
                                    <img src={downSvg} alt='' />
                                )}
                            </Col>
                            <Col
                                className={`p-0  td-order-book-ticker__usd d-flex align-items-center`}
                                lg='auto'
                            >
                                ${' '}
                                <ConvertUsd
                                    value={+get(currentTicker, 'last', 0)}
                                    symbol={get(currentMarket, 'quote_unit', '')}
                                />
                            </Col>
                        </div>
                        {tabState === 'all' || tabState === 'buy' ? (
                            <table className={classNameTable}>
                                {/* <tbody>{getBidsElm()}</tbody> */}
                                <tbody>
                                    <OrderList type='bids' pricePrecision={pricePrecision} />
                                </tbody>
                            </table>
                        ) : null}
                    </div>
                </Col>
            </Row>
            {!Number.isNaN(overviewInfo.percentAskFloat) && (
                <>
                    <div className='cnt-order-book-progress-wrapper'>
                        <div className='cnt-order-book-progress'>
                            <div className='buy' style={{ width: `${overviewInfo.percentBids}` }}>
                                <span className='buy-ratio'>{overviewInfo.percentBids}</span>
                            </div>
                            <div className='split'></div>
                            <div className='sell' style={{ width: `${overviewInfo.percentAsk}` }}>
                                <span className='sell-ratio'>{overviewInfo.percentAsk}</span>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export const NewOrderBook = React.memo(OrderBookContainer);
