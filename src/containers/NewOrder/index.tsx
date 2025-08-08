import { Slider } from 'antd';
import { PlusIcon } from 'assets/icons';
import classNames from 'classnames';
import { Decimal, FormType, WalletItemProps } from 'components';
import AppTabs, { TabItem } from 'components/AppTabs';
import { InputAmount } from 'components/InputAmount';
import { Link } from 'components/Link';
import { MIN_USD_TRADE } from 'constants/trade';
import Precision from 'enums/Precision';
import {
    cleanPositiveFloatInput,
    formatNumber,
    getAmount,
    getTotalPrice,
    precisionRegExp,
} from 'helpers';
import { useConvertToUSD } from 'hooks';
import { useTranslate } from 'hooks/useTranslate';
import floor from 'lodash/floor';
import get from 'lodash/get';
import {
    alertPush,
    orderExecuteFetch,
    OrderExecution,
    selectAmount,
    selectCurrentMarket,
    selectCurrentPrice,
    selectDepthAsks,
    selectDepthBids,
    selectMarketTickers,
    selectOrderExecuteLoading,
    selectOrderType,
    selectUserInfo,
    selectUserLoggedIn,
    selectWallets,
    setCurrentPrice,
    Wallet,
    walletsFetch,
} from 'modules';
import { divide, times } from 'number-precision';
import { TabsProps } from 'rc-tabs';
import * as React from 'react';
import { Spinner } from 'react-bootstrap';
import isEqual from 'react-fast-compare';
import { useDispatch, useSelector } from 'react-redux';
import appRouter from 'routes/AppRoute';
import { KeyLanguage } from 'translations';
import { OrderStyle } from './styles';
import { selectHiddenMarketList, selectHiddenMarketLoading } from 'modules/plugins/markettime/selectors';
import CountdownComponent from 'components/CountdownComponent';

// tslint:disable-next-line: no-empty-interface
interface OrderProps {}

const defaultFormState = {
    amountBuy: '',
    amountSell: '',
    priceBuy: '',
    priceSell: '',
    totalBuy: '',
    totalSell: '',
    percentBuyMyBalance: 0,
    percentSellMyBalance: 0,
    firstFetchedPrice: false,
};

const defaultTicker = {
    amount: 0,
    low: 0,
    last: 0,
    high: 0,
    volume: 0,
    price_change_percent: '+0.00%',
};

enum TabType {
    LIMIT = 'limit',
    MARKET = 'market',
}

const NewOrder: React.FC<OrderProps> = ({}) => {
    const dispatch = useDispatch();

    const executeLoading = useSelector(selectOrderExecuteLoading, isEqual);
    const wallets = useSelector(selectWallets, isEqual);
    const currentMarket = useSelector(selectCurrentMarket, isEqual);
    const marketTickers = useSelector(selectMarketTickers, isEqual);
    const isLoggedIn = useSelector(selectUserLoggedIn, isEqual);
    const currentPrice = useSelector(selectCurrentPrice, isEqual);
    const currentOrderType = useSelector(selectOrderType, isEqual);
    const currentAmount = useSelector(selectAmount, isEqual);
    const hiddenMarketList = useSelector(selectHiddenMarketList, isEqual);
    const hiddenMarketLoading = useSelector(selectHiddenMarketLoading); 
    const translate = useTranslate();
    const { otp } = useSelector(selectUserInfo, isEqual);
    const getTickerValue = (value: string) => {
        return currentMarket && (marketTickers[currentMarket.id] || defaultTicker)[value];
    };

    const getHiddenMarket =  (marketId: string)=> {
        return hiddenMarketList.find( hiddenMarket => hiddenMarket.marketId === marketId );
    }
    const ratePriceUsd = +useConvertToUSD(1, get(currentMarket, 'quote_unit', ''));

    const bids = useSelector(selectDepthBids);
    const asks = useSelector(selectDepthAsks);
    const currentMarketAskPrecision = get(currentMarket, 'amount_precision', 6);
    // const currentMarketBidPrecision = get(currentMarket, 'price_precision', 6);

    const [tabTypeSelectedState, setTabTypeSelectedState] = React.useState<TabType>(TabType.LIMIT);

    const isLimitTab = tabTypeSelectedState === TabType.LIMIT;
    const [formState, setFormState] = React.useState(defaultFormState);

    const [showConfirmAction, setShowConfirmAction] = React.useState({
        buy: false,
        sell: false,
    });

    React.useEffect(() => {
        if (currentPrice && currentMarket) {
            const price = Decimal.formatRemoveZero(currentPrice, currentMarket.price_precision);
            setFormState(prev => ({ ...prev, priceBuy: price, priceSell: price }));

            changeAmountTotalSlider(currentOrderType === 'buy' ? 'buy' : 'sell', 'price');
            changeAmount(currentAmount, currentOrderType === 'buy' ? 'sell' : 'buy');
        }
    }, [currentAmount, currentPrice, currentMarket, currentOrderType]);

    React.useEffect(() => {
        setFormState(prev => ({ ...prev, firstFetchedPrice: false }));
    }, [currentMarket]);

    React.useEffect(() => {
        const last = getTickerValue('last') as number;
        if (
            currentMarket &&
            last &&
            !formState.priceBuy &&
            !formState.priceSell &&
            !formState.firstFetchedPrice
        ) {
            const price = Decimal.formatRemoveZero(last, currentMarket.price_precision);
            setFormState(prev => ({
                ...prev,
                priceBuy: price,
                priceSell: price,
                firstFetchedPrice: true,
            }));
        }
    }, [currentMarket, marketTickers]);

    React.useEffect(() => {
        if (isLoggedIn && !wallets.length) {
            dispatch(walletsFetch());
        }
    }, [isLoggedIn, wallets]);

    React.useEffect(() => {
        setFormState(defaultFormState);
    }, [currentMarket && currentMarket.id, tabTypeSelectedState]);

    const resetAfterSubmit = (type: FormType) => {
        setFormState(prev => ({
            ...prev,
            priceBuy: prev.priceBuy || defaultFormState.priceBuy,
            priceSell: prev.priceSell || defaultFormState.priceSell,
            ...(type === 'sell'
                ? {
                      totalSell: defaultFormState.totalSell,
                      amountSell: defaultFormState.amountSell,
                      percentSellMyBalance: defaultFormState.percentSellMyBalance,
                  }
                : {
                      totalBuy: defaultFormState.totalBuy,
                      amountBuy: defaultFormState.amountBuy,
                      percentBuyMyBalance: defaultFormState.percentBuyMyBalance,
                  }),
        }));
    };

    const changeAmountTotalSlider = (
        type: FormType,
        field: 'amount' | 'slider' | 'total' | 'price',
    ) => {
        if (currentMarket) {
            const { amount_precision, price_precision, quote_unit, base_unit } = currentMarket;
            const walletQuote = getWallet(quote_unit, wallets);
            const walletBase = getWallet(base_unit, wallets);
            const balance = get(type === 'buy' ? walletQuote : walletBase, 'balance', 0);
            const lastPrice = floor(getTickerValue('last'), price_precision);
            const proposals = type === 'sell' ? bids : asks;
            if (balance) {
                if (type === 'sell') {
                    switch (field) {
                        case 'amount':
                            if (tabTypeSelectedState === TabType.LIMIT) {
                                setFormState(prev => {
                                    let percentSellMyBalance = prev.percentSellMyBalance;

                                    if (+prev.priceSell && +prev.amountSell) {
                                        percentSellMyBalance = times(
                                            divide(+prev.amountSell, +balance),
                                            100,
                                        );
                                        // percentSellMyBalance = floor(
                                        //     (+prev.amountSell / +balance) * 100,
                                        // );
                                    }
                                    let totalSell = prev.totalSell;
                                    if (+prev.amountSell && +prev.priceSell) {
                                        // totalSell = new DecimalLib(prev.amountSell)
                                        //     .times(prev.priceSell)
                                        //     .toFixed(Precision.MAX, DecimalLib.ROUND_FLOOR)
                                        //     .toString();
                                        totalSell = floor(
                                            times(+prev.amountSell, +prev.priceSell),
                                            Precision.MAX,
                                        ).toString();
                                    }
                                    // const totalSell =
                                    //     +prev.amountSell && +prev.priceSell
                                    //         ? floor(
                                    //               +prev.amountSell * +prev.priceSell,
                                    //               8,
                                    //           ).toString()
                                    //         : prev.totalSell;

                                    return {
                                        ...prev,
                                        percentSellMyBalance,
                                        totalSell,
                                    };
                                });
                            } else {
                                setFormState(prev => {
                                    let percentSellMyBalance = prev.percentSellMyBalance;

                                    if (+prev.priceSell && +prev.amountSell) {
                                        percentSellMyBalance = times(
                                            divide(+prev.amountSell, +balance),
                                            100,
                                        );
                                        // percentSellMyBalance = floor(
                                        //     (+prev.amountSell / +balance) * 100,
                                        // );
                                    }
                                    const totalSell =
                                        getTotalPrice(prev.amountSell, lastPrice, proposals) + '';
                                    return {
                                        ...prev,
                                        percentSellMyBalance,
                                        totalSell,
                                    };
                                });
                            }

                            break;
                        case 'slider':
                            if (isLimitTab) {
                                setFormState(prev => {
                                    const amountSell =
                                        +prev.priceSell && prev.percentSellMyBalance
                                            ? floor(
                                                  (+balance / 100) * prev.percentSellMyBalance,
                                                  amount_precision,
                                              ).toString()
                                            : prev.amountSell;
                                    const totalSell =
                                        +amountSell && +prev.priceSell
                                            ? floor(+prev.priceSell * +amountSell, 8).toString()
                                            : prev.totalSell;

                                    return {
                                        ...prev,
                                        amountSell,
                                        totalSell,
                                    };
                                });
                            } else {
                                setFormState(prev => {
                                    const amountSell =
                                        lastPrice && prev.percentSellMyBalance
                                            ? floor(
                                                  (+balance / 100) * prev.percentSellMyBalance,
                                                  amount_precision,
                                              ).toString()
                                            : prev.amountSell;
                                    const totalSell =
                                        getTotalPrice(amountSell, lastPrice, proposals) + '';
                                    return {
                                        ...prev,
                                        amountSell,
                                        totalSell,
                                    };
                                });
                            }
                            break;
                        case 'total':
                            setFormState(prev => {
                                const amountSell =
                                    +prev.totalSell && +prev.priceSell
                                        ? floor(
                                              +prev.totalSell / +prev.priceSell,
                                              amount_precision,
                                          ).toString()
                                        : prev.amountSell;
                                const percentSellMyBalance = +amountSell
                                    ? floor((+amountSell / +balance) * 100)
                                    : 0;

                                return {
                                    ...prev,
                                    amountSell,
                                    percentSellMyBalance:
                                        percentSellMyBalance > 100 ? 100 : percentSellMyBalance,
                                };
                            });
                            break;
                        case 'price':
                            setFormState(prev => {
                                let totalSell = defaultFormState.totalSell;
                                if (+prev.amountSell && +prev.priceSell) {
                                    totalSell = floor(
                                        times(+prev.amountSell, +prev.priceSell),
                                        Precision.MAX,
                                    ).toString();
                                }
                                return {
                                    ...prev,
                                    totalSell,
                                };
                            });
                            break;
                        default:
                            break;
                    }
                } else {
                    switch (field) {
                        case 'amount':
                            if (isLimitTab) {
                                setFormState(prev => {
                                    const percentBuyMyBalance =
                                        +prev.priceBuy && +prev.amountBuy
                                            ? floor(
                                                  (+prev.amountBuy * +prev.priceBuy) /
                                                      (+balance / 100),
                                              )
                                            : 0;
                                    const totalBuy =
                                        +prev.amountBuy && +prev.priceBuy
                                            ? floor(+prev.amountBuy * +prev.priceBuy, 8).toString()
                                            : '';

                                    return {
                                        ...prev,
                                        percentBuyMyBalance,
                                        totalBuy,
                                    };
                                });
                            } else {
                                setFormState(prev => {
                                    const maxBuy = balance
                                        ? Decimal.format(
                                              getAmount(Number(balance), proposals, 1),
                                              currentMarketAskPrecision,
                                          )
                                        : '';
                                    const percentBuyMyBalance = +prev.amountBuy
                                        ? (Number(prev.amountBuy) / Number(maxBuy)) * 100
                                        : 0;
                                    const totalBuy =
                                        getTotalPrice(prev.amountBuy, lastPrice, proposals) + '';
                                    return {
                                        ...prev,
                                        percentBuyMyBalance,
                                        totalBuy,
                                    };
                                });
                            }

                            break;
                        case 'slider':
                            if (isLimitTab) {
                                setFormState(prev => {
                                    const totalBuy =
                                        +prev.priceBuy && prev.percentBuyMyBalance
                                            ? (
                                                  floor(
                                                      prev.percentBuyMyBalance * (+balance / 100),
                                                      8,
                                                  ) || 0
                                              ).toString()
                                            : prev.totalBuy;
                                    const amountBuy =
                                        +totalBuy && +prev.priceBuy
                                            ? floor(
                                                  +totalBuy / +prev.priceBuy,
                                                  amount_precision,
                                              ).toString()
                                            : prev.amountBuy;

                                    return {
                                        ...prev,
                                        amountBuy,
                                        totalBuy,
                                    };
                                });
                            } else {
                                setFormState(prev => {
                                    const amountBuy =
                                        balance && prev.percentBuyMyBalance
                                            ? Decimal.format(
                                                  getAmount(
                                                      Number(balance),
                                                      proposals,
                                                      prev.percentBuyMyBalance / 100,
                                                  ),
                                                  currentMarketAskPrecision,
                                              )
                                            : '';
                                    const totalBuy =
                                        getTotalPrice(amountBuy, lastPrice, proposals) + '';
                                    return {
                                        ...prev,
                                        amountBuy,
                                        totalBuy,
                                    };
                                });
                            }
                            break;
                        case 'total':
                            setFormState(prev => {
                                const amountBuy =
                                    +prev.priceBuy && +prev.totalBuy
                                        ? floor(
                                              +prev.totalBuy / +prev.priceBuy,
                                              amount_precision,
                                          ).toString()
                                        : prev.amountBuy;
                                const percentBuyMyBalance =
                                    +amountBuy && +prev.totalBuy
                                        ? floor((+prev.totalBuy / +balance) * 100)
                                        : prev.percentBuyMyBalance;

                                return {
                                    ...prev,
                                    amountBuy,
                                    percentBuyMyBalance:
                                        percentBuyMyBalance > 100 ? 100 : percentBuyMyBalance,
                                };
                            });
                            break;
                        case 'price':
                            setFormState(prev => {
                                const totalBuy =
                                    +prev.amountBuy && +prev.priceBuy
                                        ? floor(+prev.amountBuy * +prev.priceBuy, 8).toString()
                                        : prev.totalBuy;
                                const percentBuyMyBalance = +totalBuy
                                    ? floor(+totalBuy / (+balance / 100))
                                    : 0;

                                return {
                                    ...prev,
                                    totalBuy,
                                    percentBuyMyBalance:
                                        percentBuyMyBalance > 100 ? 100 : percentBuyMyBalance,
                                };
                            });
                            break;
                        default:
                            break;
                    }
                }
            }
        }
    };

    const changeAmount = (value: string, type: FormType) => {
        const convertedValue = cleanPositiveFloatInput(String(value));
        if (
            convertedValue.match(
                precisionRegExp(get(currentMarket, 'amount_precision', Precision.DEFAULT)),
            )
        ) {
            if (type === 'sell') {
                setFormState(prev => ({
                    ...prev,
                    amountSell: convertedValue,
                }));
            } else {
                setFormState(prev => ({
                    ...prev,
                    amountBuy: convertedValue,
                }));
            }

            changeAmountTotalSlider(type, 'amount');
        }
    };

    const changeTotal = (value: string, type: FormType) => {
        const convertedValue = cleanPositiveFloatInput(String(value));
        if (convertedValue.match(precisionRegExp(8))) {
            if (type === 'sell') {
                setFormState(prev => ({
                    ...prev,
                    totalSell: convertedValue,
                }));
            } else {
                setFormState(prev => ({
                    ...prev,
                    totalBuy: convertedValue,
                }));
            }
            changeAmountTotalSlider(type, 'total');
        }
    };

    const changePrice = (value: string, type: FormType) => {
        const convertedValue = cleanPositiveFloatInput(String(value));
        if (convertedValue.match(precisionRegExp(get(currentMarket, 'price_precision', 6)))) {
            if (type === 'sell') {
                setFormState(prev => ({
                    ...prev,
                    priceSell: convertedValue,
                }));
            } else {
                setFormState(prev => ({
                    ...prev,
                    priceBuy: convertedValue,
                }));
            }
            changeAmountTotalSlider(type, 'price');
        }
    };

    const onChangeSlider = (value: number, type: FormType) => {
        if (currentMarket) {
            setFormState(prev => ({
                ...prev,
                percentBuyMyBalance: type === 'buy' ? value : prev.percentBuyMyBalance,
                percentSellMyBalance: type === 'sell' ? value : prev.percentSellMyBalance,
            }));

            changeAmountTotalSlider(type, 'slider');
        }
    };

    const handelTabSelected: TabsProps['onChange'] = key => {
        if (tabTypeSelectedState !== key) {
            setTabTypeSelectedState(key as TabType);
            setShowConfirmAction({
                buy: false,
                sell: false,
            });
        }
    };

    const marks = {
        0: '',
        25: '',
        50: '',
        75: '',
        100: '',
    };

    const getWallet = (currency: string, walletsParam: WalletItemProps[]) => {
        const currencyLower = currency.toLowerCase();

        return walletsParam.find(w => w.currency === currencyLower) as Wallet;
    };

    const getAvailableValue = (wallet: Wallet | undefined) => {
        return wallet && wallet.balance ? Number(wallet.balance) : 0;
    };

    const handleSubmit = (type: FormType) => {
        setShowConfirmAction(state => ({
            ...state,
            [type]: false,
        }));
        if (!currentMarket) {
            return;
        }

        dispatch(setCurrentPrice(0));
        const { id, quote_unit, price_precision, base_unit } = currentMarket;
        const walletQuote = getWallet(quote_unit, wallets);
        const walletBase = getWallet(base_unit, wallets);

        const amount = Number(type === 'sell' ? formState.amountSell : formState.amountBuy);
        const priceType = type === 'buy' ? formState.priceBuy : formState.priceSell;
        const price =
            tabTypeSelectedState === TabType.LIMIT
                ? priceType
                : floor(getTickerValue('last'), price_precision).toString();
        const available =
            type === 'buy' ? getAvailableValue(walletQuote) : getAvailableValue(walletBase);

        const resultData: OrderExecution = {
            market: id,
            side: type,
            volume: amount.toString(),
            ord_type: tabTypeSelectedState.toLowerCase(),
        };

        const order =
            tabTypeSelectedState === TabType.LIMIT ? { ...resultData, price: price } : resultData;
        let orderAllowed = true;

        const priceUsd =
            +(type === 'buy' ? formState.totalBuy : formState.totalSell) * ratePriceUsd;
        if (priceUsd < MIN_USD_TRADE) {
            dispatch(
                alertPush({
                    message: [
                        translate('error.order.create.minUsd', {
                            usd: MIN_USD_TRADE,
                            currency: quote_unit.toUpperCase(),
                        }),
                    ],
                    type: 'error',
                }),
            );

            orderAllowed = false;
        }

        if (+currentMarket.min_amount && +resultData.volume < +currentMarket.min_amount) {
            dispatch(
                alertPush({
                    message: [
                        translate('error.order.create.minAmount', {
                            amount: currentMarket.min_amount,
                            currency: base_unit.toUpperCase(),
                        }),
                    ],
                    type: 'error',
                }),
            );

            orderAllowed = false;
        }

        if (+currentMarket.min_price && +price < +currentMarket.min_price) {
            dispatch(
                alertPush({
                    message: [
                        translate('error.order.create.minPrice', {
                            price: currentMarket.min_price,
                            currency: quote_unit.toUpperCase(),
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
                            currency: quote_unit.toUpperCase(),
                        }),
                    ],
                    type: 'error',
                }),
            );

            orderAllowed = false;
        }

        if (
            (available < +formState.totalBuy && order.side === 'buy') ||
            (available < +formState.amountSell && order.side === 'sell')
        ) {
            dispatch(
                alertPush({
                    message: [
                        translate('error.order.create.available', {
                            available: available,
                            currency:
                                order.side === 'buy'
                                    ? quote_unit.toUpperCase()
                                    : base_unit.toUpperCase(),
                        }),
                    ],
                    type: 'error',
                }),
            );

            orderAllowed = false;
        }

        if (orderAllowed) {
            dispatch(orderExecuteFetch(order));
            resetAfterSubmit(type);
        }
    };

    const renderForm = () => {
        if (!currentMarket || hiddenMarketLoading) {
            return (
                <div className='h-100 d-flex justify-content-center align-items-center'>
                    <Spinner animation='border' />
                </div>
            );
        }

        const walletBase = getWallet(currentMarket.base_unit, wallets);
        const walletQuote = getWallet(currentMarket.quote_unit, wallets);
        // const priceMarket = floor(getTickerValue('last'), currentMarket.price_precision);

        const arrType: FormType[] = ['buy', 'sell'];
        const marketId =  `${currentMarket.base_unit}${currentMarket.quote_unit}`.toLowerCase();
        const FormActionsElm = () =>
            arrType.map((type, i) => {
                const { base_unit, quote_unit, state } = currentMarket;
                const isHiddenMarket = state === 'hidden';
                const isDisabledBuy =
                    !(formState.priceBuy || !isLimitTab) ||
                    !formState.amountBuy ||
                    Number(formState.amountBuy) === 0 || isHiddenMarket;
                const isDisabledSell =
                    !(formState.priceSell || !isLimitTab) ||
                    !formState.amountSell ||
                    Number(formState.amountSell) === 0 || isHiddenMarket;
                const isDisabled =
                    executeLoading || (type === 'buy' ? isDisabledBuy : isDisabledSell || !otp);
                const balance =
                    type === 'buy'
                        ? floor(+get(walletQuote, 'balance', '0'), get(walletQuote, 'fixed', 6))
                        : floor(+get(walletBase, 'balance', '0'), get(walletBase, 'fixed', 6));
                const price = type === 'buy' ? formState.priceBuy : formState.priceSell;
                const amount = type === 'buy' ? formState.amountBuy : formState.amountSell;
                const total = type === 'buy' ? formState.totalBuy : formState.totalSell;
                const percent =
                    type === 'buy' ? formState.percentBuyMyBalance : formState.percentSellMyBalance;
                const isEmptyBalance =
                    type === 'buy'
                        ? !get(walletQuote, 'balance', null)
                        : !get(walletBase, 'balance', null);
                const isDisabledSlider =
                    !isLoggedIn ||
                    (isLimitTab ? isEmptyBalance : !get(walletBase, 'balance', null));

                const btnSubmitClassName = classNames(
                    `btn submit-order btn-block mr-1 mt-1 btn-lg btn-${
                        type === 'buy' ? 'success' : 'danger'
                    } btn-block btn-lg w-100 mt-2`,
                );
                const btnCancelClassName = classNames(
                    `btn submit-order btn-block mr-1 mt-1 btn-lg btn-${
                        type === 'buy' ? 'success' : 'danger'
                    } btn-block btn-lg w-100 mt-2`,
                );

                const unit = type === 'buy' ? quote_unit.toUpperCase() : base_unit.toUpperCase();
                return (
                    <div className='col p-0' key={i}>
                        <form
                            className={`content-form-${type}`}
                            onSubmit={e => {
                                e.preventDefault();
                            }}
                        >
                            <div className='d-flex title-block mb-3'>
                                <div className='flex-fill title-block-left'>
                                    {translate(`page.body.wallets.table.available`)}
                                </div>
                                <div className='flex-fill text-right title-block-right'>
                                    <PlusIcon
                                        className='mr-2'
                                        onClick={() => appRouter.redirectToDesktopDeposit(unit)}
                                    />
                                    {` ${formatNumber(balance, 6) || '-'} `}
                                    {unit}
                                </div>
                            </div>
                            {isLimitTab && (
                                <div className='input-group mb-3'>
                                    <div className='input-group-prepend'>
                                        <span className='input-group-text d-flex align-items-center text-right'>
                                            {translate(
                                                'page.body.trade.header.newOrder.content.price',
                                            )}
                                        </span>
                                    </div>
                                    <InputAmount
                                        type='text'
                                        value={price}
                                        disabled={showConfirmAction[type]}
                                        onChange={e => changePrice(e.target.value, type)}
                                        className='form-control text-right'
                                    />

                                    <div className='input-group-append d-flex justify-content-end align-items-center'>
                                        <span className='input-group-text'>
                                            {' '}
                                            {quote_unit.toUpperCase() || 'NONE'}
                                        </span>
                                    </div>
                                </div>
                            )}
                            <div className='input-group'>
                                <div className='input-group-prepend'>
                                    <span className='input-group-text d-flex align-items-center text-right'>
                                        {translate(
                                            'page.body.trade.header.newOrder.content.amount',
                                        )}
                                    </span>
                                </div>
                                <InputAmount
                                    type='text'
                                    className='form-control text-right'
                                    value={amount}
                                    disabled={showConfirmAction[type]}
                                    onChange={e => changeAmount(e.target.value, type)}
                                />
                                <div className='input-group-append d-flex justify-content-end align-items-center'>
                                    <span className='input-group-text'>
                                        {' '}
                                        {base_unit.toUpperCase()}
                                    </span>
                                </div>
                            </div>
                            <Slider
                                disabled={isDisabledSlider || showConfirmAction[type]}
                                tipFormatter={e => `${e}%`}
                                marks={marks}
                                step={1}
                                value={percent}
                                onChange={(value: number) => {
                                    onChangeSlider(value, type);
                                }}
                            />
                            {isLoggedIn && (
                                <div className='input-group'>
                                    <div className='input-group-prepend'>
                                        <span className='input-group-text d-flex align-items-center text-right'>
                                            {translate(
                                                'page.body.trade.header.newOrder.content.total',
                                            )}
                                        </span>
                                    </div>
                                    <InputAmount
                                        type='text'
                                        className='form-control text-right'
                                        value={isLimitTab ? total : `≈${total}`}
                                        disabled={showConfirmAction[type]}
                                        onChange={e => changeTotal(e.target.value, type)}
                                    />
                                    <div className='input-group-append d-flex justify-content-end align-items-center'>
                                        <span className='input-group-text'>
                                            {' '}
                                            {quote_unit.toUpperCase()}
                                        </span>
                                    </div>
                                </div>
                            )}
                            {isLoggedIn ? (
                                <>
                                    <button
                                        type='submit'
                                        className={btnSubmitClassName}
                                        onClick={() =>
                                            showConfirmAction[type]
                                                ? handleSubmit(type)
                                                : setShowConfirmAction(state => ({
                                                      ...state,
                                                      [type]: true,
                                                  }))
                                        }
                                        disabled={isDisabled}
                                    >
                                        {isHiddenMarket  ?  
                                        <CountdownComponent date={getHiddenMarket(marketId)?.startTime}/> 
                                        :
                                        <span>
                                            {translate(
                                                (`page.body.trade.header.newOrder.content.title.${
                                                    showConfirmAction[type] ? 'confirm' : type
                                                }` as unknown) as KeyLanguage,
                                            )}
                                        </span>  } 
                                    </button>
                                    {showConfirmAction[type] && (
                                        <button
                                            type='submit'
                                            className={btnCancelClassName}
                                            style={{
                                                border: '1px solid',
                                                backgroundColor: 'unset',
                                            }}
                                            onClick={() =>
                                                setShowConfirmAction(state => ({
                                                    ...state,
                                                    [type]: false,
                                                }))
                                            }
                                        >
                                            <span>
                                                {translate(
                                                    `page.body.trade.header.newOrder.content.title.cancel`,
                                                )}
                                            </span>
                                        </button>
                                    )}
                                </>
                            ) : (
                                <div className='logger-order w-100 d-flex justify-content-center align-item-center'>
                                    <Link to='/login'> {translate('page.body.user.loggin')}</Link>
                                    <span>{translate('page.trading.newOrder.logger.or')}</span>
                                    <Link to='/register'>
                                        {' '}
                                        {translate('page.body.user.register')}
                                    </Link>
                                </div>
                            )}
                        </form>
                    </div>
                );
            });

        return (
            <div className='content-form-wrapper'>
                <div className='row'>{FormActionsElm()}</div>
            </div>
        );
    };

    const tabList: TabItem[] = [
        {
            label: translate('page.body.trade.header.newOrder.content.orderType.limit'),
            value: 'limit',
            content: renderForm(),
        },
        {
            label: translate('page.body.trade.header.newOrder.content.orderType.market'),
            value: 'market',
            content: renderForm(),
        },
    ];
    const renderTabs = () => {
        /*         const elmExtra = (
            <React.Fragment>
                <div className='tutorial'>
                    <img src={playSvg} />
                    <a className='link-tutorial' href='#' target='_blank'>
                        {translate({ id: 'page.body.trade.toolBar.right.sport' })}
                    </a>
                </div>
            </React.Fragment>
        ); */

        return (
            <AppTabs
                tabList={tabList}
                //tabBarExtraContent={elmExtra}
                defaultActiveKey='1'
                onChange={handelTabSelected}
            />
        );
    };

    return <OrderStyle>{renderTabs()}</OrderStyle>;
};

export default React.memo(NewOrder);
