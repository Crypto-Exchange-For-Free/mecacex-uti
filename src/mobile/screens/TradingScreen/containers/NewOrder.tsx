import { Decimal, FormType, NewTabPanel } from 'components';
import AppDrawer from 'components/AppDrawer';
import { MIN_USD_TRADE } from 'constants/trade';
import { getAmount, getTotalPrice } from 'helpers';
import { useConvertToUSD, useMarketsTickersFetch, useWalletsFetch } from 'hooks';
import { useTranslate } from 'hooks/useTranslate';
import capitalize from 'lodash/capitalize';
import get from 'lodash/get';
import {
    alertPush,
    orderExecuteFetch,
    selectAmount,
    selectCurrentMarket,
    selectCurrentPrice,
    selectDepthAsks,
    selectDepthBids,
    selectMarketTickers,
    selectOrderExecuteLoading,
    selectWallets,
    setCurrentAmount,
    setCurrentPrice,
    Wallet,
} from 'modules';
import { TabPane } from 'rc-tabs';
import * as React from 'react';
import isEqual from 'react-fast-compare';
import { useDispatch, useSelector } from 'react-redux';
import OrderForm from '../components/OrderForm';
import { OrderSide } from 'modules/types';

interface OrderProps {
    type: FormType;
    orderType: string | React.ReactNode;
    price: number | string;
    amount: number | string;
    available: number;
}
// tslint:disable-next-line: no-empty-interface
interface CreateOrderProps {
    orderSideSelected?: OrderSide;
    setShowOrderSideSelected?: (orderType?: OrderSide) => void;
}

const CreateOrder: React.FC<CreateOrderProps> = ({
    orderSideSelected,
    setShowOrderSideSelected,
}) => {
    useWalletsFetch();
    useMarketsTickersFetch();

    const translate = useTranslate();
    const dispatch = useDispatch();
    const currentPrice = useSelector(selectCurrentPrice, isEqual);
    const currentAmount = useSelector(selectAmount, isEqual);
    const bids = useSelector(selectDepthBids);
    const asks = useSelector(selectDepthAsks);
    const currentMarket = useSelector(selectCurrentMarket, isEqual);
    const executeLoading = useSelector(selectOrderExecuteLoading, isEqual);
    const wallets = useSelector(selectWallets, isEqual);
    const marketTickers = useSelector(selectMarketTickers, isEqual);

    const [isOpenCreateOrder, setIsOpenCreateOrder] = React.useState(
        Boolean(orderSideSelected) || false,
    );
    const [orderType, setOrderType] = React.useState<'Market' | 'Limit'>('Limit');
    const [orderSide, setOrderSide] = React.useState<FormType>(orderSideSelected || 'buy');
    const [priceLimit, setPriceLimit] = React.useState<number | undefined>(undefined);
    const [amountSell, setAmountSell] = React.useState('');
    const [amountBuy, setAmountBuy] = React.useState('');
    const isTypeSell = orderSide === 'sell';

    const ratePriceUsd = +useConvertToUSD(1, get(currentMarket, 'quote_unit', ''));

    React.useEffect(() => {
        if (orderSideSelected) {
            setOrderSide(orderSideSelected);
            setIsOpenCreateOrder(true);
        }
    }, [orderSideSelected]);
    React.useEffect(() => {
        return () => {
            dispatch(setCurrentPrice(0));
            dispatch(setCurrentAmount(''));
        };
    }, []);

    React.useEffect(() => {
        if (currentPrice && currentPrice !== priceLimit) {
            setPriceLimit(currentPrice);
        }
        const amount = isTypeSell ? amountSell : amountBuy;
        if (currentAmount && currentAmount !== amount) {
            handleAmountChange(currentAmount);
        }
    }, [currentPrice, currentAmount]);

    const handleAmountChange = (amount: string) => {
        if (isTypeSell) {
            setAmountSell(amount);
        } else {
            setAmountBuy(amount);
        }
    };

    const handleSubmit = (value: OrderProps) => {
        if (!currentMarket) {
            return;
        }

        const { amount, available, orderType, price, type } = value;
        const total = +price * +amount;

        dispatch(setCurrentPrice(0));
        dispatch(setCurrentAmount(''));

        const resultData = {
            market: currentMarket.id,
            side: type,
            volume: amount.toString(),
            ord_type: (orderType as string).toLowerCase(),
        };

        const order =
            orderType === 'Limit' ? { ...resultData, price: price.toString() } : resultData;
        let orderAllowed = true;

        const priceUsd = total * ratePriceUsd;
        if (priceUsd < MIN_USD_TRADE) {
            dispatch(
                alertPush({
                    message: [
                        translate('error.order.create.minUsd', {
                            usd: MIN_USD_TRADE,
                            currency: currentMarket.quote_unit.toUpperCase(),
                        }),
                    ],
                    type: 'error',
                }),
            );

            orderAllowed = false;
        }

        if (+resultData.volume < +currentMarket.min_amount) {
            dispatch(
                alertPush({
                    message: [
                        translate('error.order.create.minAmount', {
                            amount: currentMarket.min_amount,
                            currency: currentMarket.base_unit.toUpperCase(),
                        }),
                    ],
                    type: 'error',
                }),
            );

            orderAllowed = false;
        }

        if (+price < +currentMarket.min_price) {
            dispatch(
                alertPush({
                    message: [
                        translate('error.order.create.minPrice', {
                            price: currentMarket.min_price,
                            currency: currentMarket.quote_unit.toUpperCase(),
                        }),
                    ],
                    type: 'error',
                }),
            );

            orderAllowed = false;
        }

        if (+currentMarket.max_price && +price > +currentMarket.max_price) {
            dispatch(
                alertPush({
                    message: [
                        translate('error.order.create.maxPrice', {
                            price: currentMarket.max_price,
                            currency: currentMarket.quote_unit.toUpperCase(),
                        }),
                    ],
                    type: 'error',
                }),
            );

            orderAllowed = false;
        }

        if (
            (+available < +amount * +price && order.side === 'buy') ||
            (+available < +amount && order.side === 'sell')
        ) {
            dispatch(
                alertPush({
                    message: [
                        translate('error.order.create.available', {
                            available: available,
                            currency:
                                order.side === 'buy'
                                    ? currentMarket.quote_unit.toUpperCase()
                                    : currentMarket.base_unit.toUpperCase(),
                        }),
                    ],
                    type: 'error',
                }),
            );

            orderAllowed = false;
        }

        if (orderAllowed) {
            dispatch(orderExecuteFetch(order));
        }
    };

    const renderOrderForm = () => {
        const getWallet = (currency: string) => {
            const currencyLower = currency.toLowerCase();

            return wallets.find(w => w.currency === currencyLower) as Wallet | undefined;
        };

        const getAvailableValue = (wallet: Wallet | undefined) => {
            return wallet && wallet.balance ? Number(wallet.balance) : 0;
        };

        const proposals = isTypeSell ? bids : asks;
        const defaultCurrentTicker = { last: '0' };
        const currentTicker = marketTickers[get(currentMarket, 'id', '')];
        const disabledData = isTypeSell ? {} : { disabled: executeLoading };
        const from = get(currentMarket, 'quote_unit', '');
        const to = get(currentMarket, 'base_unit', '');
        const walletBase = getWallet(to);
        const walletQuote = getWallet(from);
        const priceMarketBuy = Number((currentTicker || defaultCurrentTicker).last);
        const priceMarketSell = Number((currentTicker || defaultCurrentTicker).last);
        const availableBase = getAvailableValue(walletBase);
        const availableQuote = getAvailableValue(walletQuote);
        const priceMarket = isTypeSell ? priceMarketSell : priceMarketBuy;
        const amount = isTypeSell ? amountSell : amountBuy;
        const currentMarketAskPrecision = get(currentMarket, 'amount_precision', 6);
        const currentMarketBidPrecision = get(currentMarket, 'price_precision', 6);
        const isHiddenMarket = get(currentMarket, 'state', '') === 'hidden';

        const handleChangeAmountBySlider = (
            value: number,
            orderType: OrderProps['orderType'],
            price: string,
        ) => {
            const available = isTypeSell ? availableBase : availableQuote;
            let newAmount = '';

            switch (orderSide) {
                case 'buy':
                    switch (orderType) {
                        case 'Limit':
                            newAmount =
                                available && +price
                                    ? Decimal.format(
                                          (available / +price) * value,
                                          currentMarketAskPrecision,
                                      )
                                    : '';

                            break;
                        case 'Market':
                            newAmount = available
                                ? Decimal.format(
                                      getAmount(Number(available), proposals, value),
                                      currentMarketAskPrecision,
                                  )
                                : '';

                            break;
                        default:
                            break;
                    }
                    break;
                case 'sell':
                    newAmount = available
                        ? Decimal.format(available * value, currentMarketAskPrecision)
                        : '';

                    break;
                default:
                    break;
            }

            handleAmountChange(newAmount);
        };

        return (
            <OrderForm
                orderType={orderType}
                type={orderSide}
                from={from}
                to={to}
                {...disabledData}
                availableBase={availableBase}
                availableQuote={availableQuote}
                priceMarket={priceMarket}
                priceLimit={priceLimit}
                isHiddenMarket={isHiddenMarket}
                onSubmit={handleSubmit}
                currentMarketAskPrecision={currentMarketAskPrecision}
                currentMarketBidPrecision={currentMarketBidPrecision}
                totalPrice={getTotalPrice(amount, priceMarket, proposals)}
                amount={amount}
                handleAmountChange={handleAmountChange}
                handleChangeAmountBySlider={handleChangeAmountBySlider}
            />
        );
    };

    const tabListInfo = [
        {
            label: translate('page.body.trade.header.newOrder.switch.buy'),
            content: orderSide === 'buy' ? renderOrderForm() : null,
            value: 'buy',
        },
        {
            label: translate('page.body.trade.header.newOrder.switch.sell'),
            content: orderSide === 'sell' ? renderOrderForm() : null,
            value: 'sell',
        },
    ] as const;

    const onChangeTab = (activeKey: string) => {
        setOrderSide(activeKey as FormType);
    };

    const renderHeaderCreateOrder = () => {
        const headerTabs = [
            {
                label: translate('page.body.trade.header.newOrder.content.orderType.limit'),
                content: orderSide === 'buy' ? renderOrderForm() : null,
                value: 'Limit',
            },
            {
                label: translate('page.body.trade.header.newOrder.content.orderType.market'),
                content: orderSide === 'sell' ? renderOrderForm() : null,
                value: 'Market',
            },
        ] as const;
        return (
            <div className='header-create-order mt-4'>
                {headerTabs.map(i => (
                    <span
                        key={i.value}
                        onClick={() => {
                            setOrderType(i.value);
                        }}
                        className={i.value === orderType ? 'active' : ''}
                    >
                        {i.label}
                    </span>
                ))}
            </div>
        );
    };

    const handleClickCreateOrder = (orderSide: FormType) => {
        setIsOpenCreateOrder(true);
        setOrderSide(orderSide);
    };

    const handleClose = () => {
        //reset selected
        if (setShowOrderSideSelected) setShowOrderSideSelected(undefined);
        setIsOpenCreateOrder(false);
    };

    const renderButtonCreateOrder = () => {
        if (!isOpenCreateOrder) {
            return (
                <div className='d-flex justify-content-between btn-submit-wrapper'>
                    <button
                        className='btn btn-submit-order btn-block mr-1 mt-1 btn-lg btn-success'
                        onClick={() => handleClickCreateOrder('buy')}
                    >
                        {capitalize(translate('page.body.trade.header.newOrder.switch.buy'))}
                    </button>
                    <button
                        className='btn btn-submit-order btn-block mr-1 mt-1 btn-lg btn-danger'
                        onClick={() => handleClickCreateOrder('sell')}
                    >
                        {capitalize(translate('page.body.trade.header.newOrder.switch.sell'))}
                    </button>
                </div>
            );
        }
        return null;
    };
    return (
        <>
            {renderButtonCreateOrder()}
            <AppDrawer
                visible={isOpenCreateOrder}
                onClose={handleClose}
                placement='bottom'
                height={370}
                header={renderHeaderCreateOrder()}
            >
                <div className='td-mobile-cpn-order'>
                    <NewTabPanel
                        defaultActiveKey={orderSide}
                        activeKey={orderSide}
                        onChange={onChangeTab}
                    >
                        {tabListInfo.map(tabInfo => (
                            <TabPane key={tabInfo.value} tabKey={tabInfo.value} tab={tabInfo.label}>
                                {tabInfo.content}
                            </TabPane>
                        ))}
                    </NewTabPanel>
                </div>
            </AppDrawer>
        </>
    );
};

const NewOrder = React.memo(CreateOrder, isEqual);

export default NewOrder;
