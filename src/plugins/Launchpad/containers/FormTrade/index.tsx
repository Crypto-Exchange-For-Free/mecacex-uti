import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BsArrowRight } from 'react-icons/bs';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { formatNumber } from 'helpers/formatNumber';
import { useTranslate } from 'hooks/useTranslate';
import { useWalletsFetch } from 'hooks/useWalletsFetch';
import {
    IPaymentMethod,
    PaymentProcessFactory,
    selectLaunchpadDetailData,
    selectLaunchpadEstimateBonusDetail,
    selectLaunchpadEstimateBonusForm,
} from 'modules/plugins/launchpad';
import {
    estimateBonusFetch,
    resetEstimateBonus,
    setModalType,
    setModalView,
    showModal,
    updateEstimateBonusForm,
} from 'modules/plugins/launchpad/actions';
import { selectUserLoggedIn } from 'modules/user/profile';
import Decimal from 'decimal.js';
import debounce from 'lodash/debounce';
import PaymentTokenCard from 'plugins/Launchpad/components/PaymentTokenCard';
import { PRESALE_DECIMAL } from 'plugins/Launchpad/constants';
import { presaleImageFactory } from 'assets/images/presale';

const AddBalanceIcon = presaleImageFactory['AddBalance'];
const bg_form = presaleImageFactory['BgTradeFrom'];

export enum FormTradeFactory {
    REGISTER = 'register',
    PRICE = 'price',
}

export interface FormTradeProps {
    projectId: string;
}

const FormTrade: React.FC<FormTradeProps> = ({ projectId }) => {
    const wallet = useWalletsFetch();
    const dispatch = useDispatch();
    const form = useSelector(selectLaunchpadEstimateBonusForm);
    const estimate = useSelector(selectLaunchpadEstimateBonusDetail);
    const launchpadDetail = useSelector(selectLaunchpadDetailData);
    const isLogin = useSelector(selectUserLoggedIn);
    const translate = useTranslate();

    const [activeTab, setActiveTab] = useState<FormTradeFactory>(FormTradeFactory.REGISTER);

    if (!launchpadDetail) return null;

    useEffect(() => {
        dispatch(updateEstimateBonusForm({ projectId }));
    }, [projectId]);

    useEffect(() => {
        handleInputChange('amount', null);
    }, [form.paymentMethodId, projectId]);

    useEffect(() => {
        handleInputChange(
            'paymentMethodId',
            launchpadDetail?.paymentMethods?.[0]?.methodId || null,
        );
    }, [projectId]);

    const getCurrencyWallet = useMemo(() => {
        return wallet?.find(
            item =>
                item.currency ===
                launchpadDetail?.paymentMethods?.find(
                    item => item.methodId === form.paymentMethodId,
                )?.paymentToken,
        );
    }, [wallet, form.paymentMethodId, launchpadDetail]);

    const getPaymentMethod = useMemo(() => {
        return launchpadDetail?.paymentMethods?.find(
            item => item.methodId === form.paymentMethodId,
        );
    }, [form.paymentMethodId, launchpadDetail]);

    const debouncedFetch = useMemo(
        () =>
            debounce(form => {
                if (form.projectId && form.paymentMethodId && form.amount !== null) {
                    dispatch(
                        estimateBonusFetch({
                            projectId: form.projectId,
                            paymentMethodId: form.paymentMethodId,
                            amount: form.amount,
                        }),
                    );
                }
            }, 500),
        [],
    );

    const handleInputChange = useCallback(
        (key: string, value: any) => {
            dispatch(updateEstimateBonusForm({ [key]: value }));
            debouncedFetch({ ...form, [key]: value });
        },
        [debouncedFetch, form],
    );

    const handlePaymentMethodChange = useCallback((methodId: string) => {
        handleInputChange('paymentMethodId', methodId);
        dispatch(resetEstimateBonus());
    }, []);

    useEffect(() => {
        handleInputChange('projectId', getPaymentMethod?.projectId);
    }, [getPaymentMethod?.projectId]);

    //  add max amount to input
    const handleMaxButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        let amount = getCurrencyWallet?.balance || 0;
        if (getPaymentMethod) {
            amount = Math.min(
                new Decimal(getCurrencyWallet?.balance || 0).toNumber(),
                getPaymentMethod.maxAmount,
            );
        }

        let formattedAmount;
        if (Number.isInteger(amount)) {
            formattedAmount = amount.toString();
        } else {
            formattedAmount = new Decimal(amount).toFixed(8, Decimal.ROUND_DOWN);
        }

        handleInputChange('amount', formattedAmount);
    };

    const renderWarning = useCallback(() => {
        if (form.amount === null) return null;

        if (getPaymentMethod) {
            if (form.amount > getPaymentMethod.maxAmount) {
                return (
                    <p className='launchpad-detail-register__warning'>
                        {translate('page.launchpad.warning.exceedsMax')}
                    </p>
                );
            }
            if (form.amount < getPaymentMethod.minAmount) {
                return (
                    <p className='launchpad-detail-register__warning'>
                        {translate('page.launchpad.warning.belowMin')}
                    </p>
                );
            }
        }

        if (getCurrencyWallet && form?.amount > Number(getCurrencyWallet?.balance || 0)) {
            return (
                <p className='launchpad-detail-register__warning'>
                    {translate('page.launchpad.warning.insufficientBalance')}
                </p>
            );
        }

        return null;
    }, [form.amount, getPaymentMethod, getCurrencyWallet, translate]);

    const isDisabled = useMemo(() => {
        return form.amount === null || renderWarning() !== null;
    }, [form.amount, renderWarning]);

    // open modal
    const handleFormSubmit = useCallback(
        (event: React.FormEvent) => {
            event.preventDefault();
            if (isDisabled) {
                return;
            }
            // handle Modal patyment state
            dispatch(setModalView(PaymentProcessFactory.Confirm));
            dispatch(setModalType('info'));
            dispatch(showModal());
        },
        [isDisabled],
    );

    const renderTabBody = () => {
        switch (activeTab) {
            case FormTradeFactory.REGISTER:
                return (
                    <div className='launchpad-detail-register__content'>
                        <div className='launchpad-detail-register__list'>
                            {launchpadDetail?.paymentMethods?.map((item: IPaymentMethod, index) => (
                                <PaymentTokenCard
                                    key={`payment-token-${index}`}
                                    paymentIcon={item.paymentIcon}
                                    paymentToken={item.paymentToken}
                                    active={form.paymentMethodId === item.methodId}
                                    onClick={() => handlePaymentMethodChange(item.methodId)}
                                />
                            ))}
                        </div>
                        {form.paymentMethodId ? (
                            <form className='launchpad-detail-register__form'>
                                <label
                                    htmlFor='amount'
                                    className='launchpad-detail-register__label'
                                >
                                    {translate('page.launchpad.label.amount')}
                                </label>
                                <ul className='launchpad-detail-register__form__amount'>
                                    <li>
                                        <span>
                                            {' '}
                                            Min:{' '}
                                            {formatNumber(
                                                getPaymentMethod?.minAmount,
                                                PRESALE_DECIMAL,
                                            )}{' '}
                                            {getPaymentMethod?.paymentToken?.toUpperCase()}
                                        </span>
                                    </li>
                                    <li>
                                        <span>
                                            Max :{' '}
                                            {formatNumber(
                                                getPaymentMethod?.maxAmount,
                                                PRESALE_DECIMAL,
                                            )}{' '}
                                            {getPaymentMethod?.paymentToken?.toUpperCase()}
                                        </span>
                                    </li>
                                </ul>

                                <div className='launchpad-detail-register__input-group'>
                                    <input
                                        type='number'
                                        id='amount'
                                        className='launchpad-detail-register__input'
                                        placeholder={`${translate(
                                            'page.body.history.trade.content.side.buy',
                                        )} ${launchpadDetail?.tokenId?.toUpperCase()}`}
                                        value={form?.amount ?? ''}
                                        maxLength={9}
                                        onChange={e =>
                                            handleInputChange('amount', e?.target?.value)
                                        }
                                    />
                                    <button
                                        type='button'
                                        className='launchpad-detail-register__max-button'
                                        onClick={handleMaxButtonClick}
                                    >
                                        {getCurrencyWallet &&
                                            getCurrencyWallet.currency?.toUpperCase()}{' '}
                                        <span className='launchpad-detail-register__max-button--hightline'>
                                            {translate('page.launchpad.button.max')}
                                        </span>
                                    </button>
                                </div>
                                {renderWarning()}
                                {getCurrencyWallet && (
                                    <Link
                                        to={`/wallets/deposit/coin/${getCurrencyWallet.currency?.toUpperCase()}`}
                                        className='launchpad-detail-register__balance'
                                    >
                                        {translate('page.launchpad.label.available')}{' '}
                                        <span>
                                            {formatNumber(
                                                getCurrencyWallet?.balance,
                                                PRESALE_DECIMAL,
                                            )}{' '}
                                            {getCurrencyWallet?.currency?.toUpperCase()}
                                        </span>
                                        <img src={AddBalanceIcon} alt='Mecacex-checkIcon' />
                                    </Link>
                                )}
                                <div className='launchpad-detail-register__summary'>
                                    <div className='launchpad-detail-register__summary-bonus'>
                                        <div className='launchpad-detail-register__summary-bonus__container'>
                                            <p className='launchpad-detail-register__summary-bonus-title'>
                                                {translate('page.launchpad.summary.calculate')}
                                            </p>
                                        </div>
                                        <p className='launchpad-detail-register__summary-bonus-amount lb--hight-light'>
                                            {estimate?.calculatedTokens
                                                ? `${
                                                      estimate?.calculatedTokens
                                                  } ${launchpadDetail?.tokenId?.toUpperCase()}`
                                                : '---'}
                                        </p>
                                    </div>
                                    <div className='launchpad-detail-register__summary-bonus'>
                                        <div className='launchpad-detail-register__summary-bonus__container'>
                                            <p className='launchpad-detail-register__summary-bonus-title'>
                                                {translate('page.launchpad.summary.bonus')}
                                            </p>
                                        </div>
                                        <p className='launchpad-detail-register__summary-bonus-amount lb--primary'>
                                            {estimate?.totalBonus
                                                ? `${
                                                      estimate?.totalBonus
                                                  } ${launchpadDetail?.tokenId?.toUpperCase()}`
                                                : '---'}
                                        </p>
                                    </div>
                                    <div className='launchpad-detail-register__summary-bonus'>
                                        <div className='launchpad-detail-register__summary-bonus__container'>
                                            <p className='launchpad-detail-register__summary-bonus-title'>
                                                {translate('page.launchpad.summary.total')}
                                            </p>
                                        </div>
                                        <p className='launchpad-detail-register__summary-bonus-amount lb--white'>
                                            {estimate?.totalReceived
                                                ? `${
                                                      estimate.totalReceived
                                                  } ${launchpadDetail?.tokenId?.toUpperCase()}`
                                                : '---'}
                                        </p>
                                    </div>
                                </div>
                                {isLogin ? (
                                    <button
                                        type='submit'
                                        className={`launchpad-detail-register__submit-button ${
                                            isDisabled
                                                ? 'launchpad-detail-register__submit-button--disabled'
                                                : ''
                                        }`}
                                        disabled={isDisabled}
                                        onClick={handleFormSubmit}
                                    >
                                        {translate('page.launchpad.button.confirm')}
                                    </button>
                                ) : (
                                    <Link
                                        to='/login'
                                        className='launchpad-detail-register__submit-button'
                                    >
                                        {translate('page.launchpad.button.login')}
                                    </Link>
                                )}
                            </form>
                        ) : null}
                    </div>
                );
            case FormTradeFactory.PRICE:
                return (
                    <div className='launchpad-detail__content'>
                        <div className='launchpad-detail-register-price__list'>
                            {launchpadDetail?.coinBonuses?.map((bonus, index) => (
                                <div
                                    key={`launchpad-detail-register__${index}`}
                                    className='launchpad-detail-register-price__item'
                                >
                                    <div className='launchpad-detail-register-price__item__icon'>
                                        <img src={launchpadDetail?.tokenIcon} alt='Token Icon' />
                                        <span>{launchpadDetail?.tokenId?.toUpperCase()}</span>
                                    </div>
                                    <div className='launchpad-detail-register-price__item__info'>
                                        <span>{bonus.minAmount}</span>
                                        <span>
                                            <BsArrowRight />{' '}
                                        </span>
                                        <span>{bonus.maxAmount}</span>
                                    </div>
                                    {bonus.bonusPercentage !== null ? (
                                        <div className='launchpad-detail-register-price__item__bonus'>
                                            {translate('page.launchpad.bonus.percentage', {
                                                percentage: bonus.bonusPercentage,
                                            })}
                                        </div>
                                    ) : (
                                        <div className='launchpad-detail-register-price__item__bonus'>
                                            {translate('page.launchpad.bonus.fixed', {
                                                fixed: bonus.fixedBonus,
                                                token: launchpadDetail?.tokenId?.toUpperCase(),
                                            })}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div
            className='launchpad-detail-register'
            style={{
                backgroundImage: `url(${bg_form})`,
            }}
        >
            <div className='launchpad-detail-register__header'>
                <div className='launchpad-detail-register__tabs'>
                    <div
                        onClick={() => setActiveTab(FormTradeFactory.REGISTER)}
                        className={`launchpad-detail-register__tab ${
                            activeTab === FormTradeFactory.REGISTER
                                ? 'launchpad-detail-register__tab--active'
                                : ''
                        }`}
                    >
                        {translate('page.launchpad.tab.sale')}
                    </div>
                    <div
                        onClick={() => setActiveTab(FormTradeFactory.PRICE)}
                        className={`launchpad-detail-register__tab ${
                            activeTab === FormTradeFactory.PRICE
                                ? 'launchpad-detail-register__tab--active'
                                : ''
                        }`}
                    >
                        {translate('page.launchpad.tab.price')}
                    </div>
                </div>
            </div>
            {renderTabBody()}
        </div>
    );
};

export default React.memo(FormTrade);
