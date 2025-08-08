import { Slider } from 'antd';
import { FormType, OnSubmitCallback, OrderProps, Decimal } from 'components';
import AppInput from 'components/AppInput';
import { cleanPositiveFloatInput, precisionRegExp, formatNumber } from 'helpers';
import { usePrevious } from 'hooks';
import { isEqual } from 'lodash';
import React from 'react';
import { FormControlProps, Button } from 'react-bootstrap';
import { selectUserLoggedIn } from 'modules';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslate } from 'hooks/useTranslate';
import { useHistory } from 'react-router';
import appRouter from 'routes/AppRoute';
import classNames from 'classnames';
import { PlusIcon } from 'assets/icons';
import { fetchhiddenMarketList } from 'modules/plugins/markettime/actions';
import { selectHiddenMarketList } from 'modules/plugins/markettime/selectors';
import CountdownComponent from 'components/CountdownComponent';

interface OrderFormProps {
    orderType: 'Limit' | 'Market';
    /**
     * Price that is applied during total order amount calculation when type is Market
     */
    priceMarket: number;
    /**
     * Price that is applied during total order amount calculation when type is Market
     */
    priceLimit?: number;
    /**
     * Type of form, can be 'buy' or 'cell'
     */
    type: FormType;
    /**
     * Additional class name. By default element receives `td-order` class
     * @default empty
     */
    className?: string;
    /**
     * Name of currency for price field
     */
    from: string;
    /**
     * Name of currency for amount field
     */
    to: string;
    /**
     * Amount of money in a wallet
     */
    availableBase?: number;
    /**
     * Amount of money in a wallet
     */
    availableQuote?: number;
    /**
     * Precision of amount, total, available, fee value
     */
    currentMarketAskPrecision: number;
    /**
     * Precision of price value
     */
    currentMarketBidPrecision: number;
    /**
     * Whether order is disabled to execute
     */
    disabled?: boolean;
    /**
     * Callback that is called when form is submitted
     */

    isHiddenMarket: boolean;
    onSubmit: OnSubmitCallback;
    listenInputPrice?: () => void;
    totalPrice: number;
    amount: string;
    handleAmountChange: (amount: string) => void;
    handleChangeAmountBySlider: (
        value: number,
        orderType: OrderProps['orderType'],
        price: string,
    ) => void;
}

interface OrderFormState {
    orderType: OrderProps['orderType'];
    price: string;
    priceMarket: number;
    amountFocused: boolean;
    priceFocused: boolean;
}

const OrderForm = React.memo<OrderFormProps>(props => {
    const history = useHistory();
    const dispatch = useDispatch();
    const translate = useTranslate();
    const userLogin = useSelector(selectUserLoggedIn);
    const { orderType, type } = props;
    const [price, setPrice] = React.useState<OrderFormState['price']>('');
    const [priceMarket, setPriceMarket] = React.useState<OrderFormState['priceMarket']>(
        props.priceMarket,
    );
    const [percent, setPercent] = React.useState<number>(0);
    const hiddenMarkets = useSelector(selectHiddenMarketList);
    const marketId = props.to + props.from;
    const priceLimitPrevious = usePrevious(props.priceLimit);

    const [isShowBtnConfirm, setShowBtnConfirm] = React.useState(false);
    React.useEffect(() => {
        const nextPriceLimitTruncated = Decimal.formatRemoveZero(
            props.priceMarket,
            props.currentMarketBidPrecision,
        );
        setPrice(nextPriceLimitTruncated);
    }, []);

    React.useEffect(() => {
        const nextPriceLimitTruncated = Decimal.formatRemoveZero(
            props.priceLimit,
            props.currentMarketBidPrecision,
        );
        if (
            orderType === 'Limit' &&
            props.priceLimit &&
            priceLimitPrevious !== props.priceLimit &&
            nextPriceLimitTruncated !== price
        ) {
            setPrice(nextPriceLimitTruncated);
        }

        if (priceMarket !== props.priceMarket) {
            setPriceMarket(props.priceMarket);
        }
    }, [
        props.priceLimit,
        props.priceMarket,
        props.currentMarketBidPrecision,
        orderType,
        priceMarket,
        price,
    ]);

    React.useEffect(() => {
        dispatch(fetchhiddenMarketList());
    }, []);
    const isTypeSell = type === 'sell';
    const available = isTypeSell ? props.availableBase : props.availableQuote;
    const unit = isTypeSell ? props.to : props.from;

    const getHiddenMarket = (marketId: string) => {
        return hiddenMarkets.find(market => market.marketId === marketId);
    };


    const total = React.useMemo(
        () =>
            orderType === 'Market'
                ? props.totalPrice
                : (Number(props.amount) || 0) * (Number(price) || 0),
        [orderType, price, props.totalPrice, props.amount],
    );

    const safePrice = React.useMemo(
        () => (props.amount && props.totalPrice / Number(props.amount)) || props.priceMarket,
        [props.totalPrice, props.amount, props.priceMarket],
    );

    const handleSubmit = React.useCallback<React.FormEventHandler<HTMLFormElement>>(
        e => {
            e.preventDefault();
            const order = {
                type,
                orderType,
                amount: props.amount,
                price:
                    orderType === 'Market'
                        ? Decimal.formatRemoveZero(priceMarket, props.currentMarketBidPrecision)
                        : price,
                available: available || 0,
            };
            setShowBtnConfirm(false);
            props.onSubmit(order);
            setPrice('');
            props.handleAmountChange('');
        },
        [
            props.amount,
            available,
            price,
            priceMarket,
            type,
            orderType,
            props.onSubmit,
            props.handleAmountChange,
        ],
    );

    const hasBtnDisabled = React.useCallback((): boolean => {
        if (!userLogin) {
            return false;
        }
        const invalidAmount = Number(props.amount) <= 0;
        const invalidLimitPrice = Number(price) <= 0 && orderType === 'Limit';
        const invalidMarketPrice = safePrice <= 0 && orderType === 'Market';

        return (
            props.disabled || !available || invalidAmount || invalidLimitPrice || invalidMarketPrice || props.isHiddenMarket
        );
    }, [props.amount, available, orderType, price, props.disabled, safePrice, marketId]);

    const priceText = translate('page.body.trade.header.newOrder.content.price');
    const amountText = translate('page.body.trade.header.newOrder.content.amount');

    const changeAmount: FormControlProps['onChange'] = e => {
        const { value } = e.target;
        const convertedValue = cleanPositiveFloatInput(String(value));

        if (convertedValue.match(precisionRegExp(props.currentMarketAskPrecision))) {
            props.handleAmountChange(convertedValue);
        }
    };

    const changeAmountBySlider = (value: number) => {
        setPercent(value);
        props.handleChangeAmountBySlider(value / 100, orderType, price);
    };

    const handlePriceChange: FormControlProps['onChange'] = e => {
        const { value } = e.target;
        const convertedValue = cleanPositiveFloatInput(String(value));

        if (convertedValue.match(precisionRegExp(props.currentMarketBidPrecision))) {
            setPrice(convertedValue);
        }
    };

    const marks = {
        0: '',
        25: '',
        50: '',
        75: '',
        100: '',
    };

    const getBtnActionText = () => {
        if (!userLogin) {
            return translate('page.login.signIn');
        }

        if(props.isHiddenMarket){
            const sellCountClass = classNames({
                sell: type === 'sell',
              });
            return <CountdownComponent className={sellCountClass} date={getHiddenMarket(marketId)?.startTime}/>
        }

        if (isShowBtnConfirm) {
            return translate('page.body.trade.header.newOrder.content.title.cancel');
        }
        return `${
            //@ts-ignore
            translate(`page.body.trade.header.newOrder.content.tabs.${type}`)
        } ${unit.toUpperCase()}`;
    };

    const handleClickBtnAction = () => {
        if (!userLogin) {
            return history.push(appRouter.login);
        }
        setShowBtnConfirm(!isShowBtnConfirm);
    };

    const renderAvailableField = () => {
        return (
            <div className='td-mobile-cpn-order-item__balance__item d-flex justify-content-between'>
                <div className='td-mobile-cpn-order-item__balance__item__amount'>
                    {translate('page.body.trade.header.newOrder.content.available')}{' '}
                </div>
                <div className='td-mobile-cpn-order-item__balance__item__unit'>
                    <PlusIcon onClick={() => appRouter.redirectToMobileDeposit(unit)} />
                    <span>{available || 0}</span>
                    <span> {unit.toUpperCase()}</span>
                </div>
            </div>
        );
    };

    const btnActionClassName = classNames('td-mobile-cpn-order-item__submit', {
        ['cancel']: isShowBtnConfirm,
        ['sell']: type === 'sell',
        ['buy']: type === 'buy',
    });

    return (
        <form className='td-mobile-cpn-order-item' onSubmit={handleSubmit}>
            <div className='td-mobile-cpn-order-item__balance'>{renderAvailableField()}</div>

            {orderType === 'Limit' && (
                <AppInput
                    value={price}
                    placeholder={priceText}
                    disabled={isShowBtnConfirm}
                    onChange={handlePriceChange}
                    labelText={priceText}
                    unitText={props.from.toUpperCase()}
                />
            )}
            <AppInput
                value={props.amount}
                placeholder={amountText}
                disabled={isShowBtnConfirm}
                labelText={amountText}
                onChange={changeAmount}
                aria-describedby='order-amount'
                unitText={props.to.toUpperCase()}
            />

            <Slider
                value={percent}
                step={25}
                onChange={changeAmountBySlider}
                tipFormatter={e => `${e}%`}
                marks={marks}
            />

            <AppInput
                labelText='Order Value'
                value={formatNumber(total)}
                unitText={props.from.toUpperCase()}
            />

            <div className='d-flex gap-2'>
                <Button
                    disabled={hasBtnDisabled()}
                    block={true}
                    className={btnActionClassName}
                    onClick={handleClickBtnAction}
                    variant={isTypeSell ? 'danger' : 'success'}
                    type='button'
                >
                    {getBtnActionText()}
                </Button>
                {isShowBtnConfirm && (
                    <Button
                        block={true}
                        className={`td-mobile-cpn-order-item__submit confirm m-0 ml-2`}
                        variant={isTypeSell ? 'danger' : 'success'}
                        type='submit'
                    >
                        {translate(`page.body.trade.header.newOrder.content.title.confirm`)}
                    </Button>
                )}
            </div>
        </form>
    );
}, isEqual);

export default OrderForm;
