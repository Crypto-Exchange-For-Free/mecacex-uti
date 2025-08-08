import React, { useCallback, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { CloseIcon } from 'assets/icons';
import Decimal from 'decimal.js';
import { useTranslate } from 'hooks/useTranslate';
import { useWalletsFetch } from 'hooks/useWalletsFetch';
import isEqual from 'lodash/isEqual';
import useDeepMemo from 'hooks/useDeepMemo';
import debounce from 'lodash/debounce';
import {
    IPaymentMethod,
    selectLaunchpadDetailData,
    selectLaunchpadEstimateBonusDetail,
    selectLaunchpadEstimateBonusForm,
    selectLaunchpadPaymentError,
    selectLaunchpadPaymentLoading,
} from 'modules/plugins/launchpad';
import {
    estimateBonusFetch,
    launchpadPaymentPost,
    launchpadPaymentReset,
    resetEstimateBonus,
    updateEstimateBonusForm,
} from 'modules/plugins/launchpad/actions';
import { selectUserLoggedIn } from 'modules/user/profile';
import PaymentTokenCard from 'plugins/Launchpad/components/PaymentTokenCard';
import { formatNumber } from 'helpers/formatNumber';
import { PRESALE_DECIMAL } from '../../constants';
import { presaleImageFactory } from 'assets/images/presale';
import Error from '../../components/Error';
import { AiOutlineLoading } from 'react-icons/ai';
const AddBalanceIcon = presaleImageFactory['AddBalance'];

export enum FormTradeFactory {
    REGISTER = 'register',
    PRICE = 'price',
}

export interface FormTradeProps {
    projectId: string;
    isOpen: boolean;
    onClose: () => void;
    goToHistory: () => void;
}

const FormTrade: React.FC<FormTradeProps> = ({ projectId, isOpen, onClose, goToHistory }) => {
    const wallet = useWalletsFetch();
    const dispatch = useDispatch();
    const isLogin = useSelector(selectUserLoggedIn);
    const translate = useTranslate();
    const form = useSelector(selectLaunchpadEstimateBonusForm);
    const estimate = useSelector(selectLaunchpadEstimateBonusDetail, isEqual);
    const launchpadDetail = useSelector(selectLaunchpadDetailData, isEqual);
    const paymentLoading = useSelector(selectLaunchpadPaymentLoading);
    const paymentError = useSelector(selectLaunchpadPaymentError);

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

    const getCurrencyWallet = useDeepMemo(() => {
        return wallet?.find(
            item =>
                item.currency ===
                launchpadDetail?.paymentMethods?.find(
                    item => item.methodId === form.paymentMethodId,
                )?.paymentToken,
        );
    }, [wallet, form.paymentMethodId, launchpadDetail]);

    const getPaymentMethod = useDeepMemo(() => {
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
        [dispatch],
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
    }, [getPaymentMethod, handleInputChange]);

    //  add max amount to input
    const handleMaxButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        if (!isLogin) return;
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
                    <p className='launchpad-detail-register-mobile__warning'>
                        {translate('page.mobile.launchpad.warning.exceedsMax')}
                    </p>
                );
            }
            if (form.amount < getPaymentMethod.minAmount) {
                return (
                    <p className='launchpad-detail-register-mobile__warning'>
                        {translate('page.mobile.launchpad.warning.belowMin')}
                    </p>
                );
            }
        }

        if (getCurrencyWallet && form?.amount > Number(getCurrencyWallet?.balance || 0)) {
            return (
                <p className='launchpad-detail-register-mobile__warning'>
                    {translate('page.mobile.launchpad.warning.insufficientBalance')}
                </p>
            );
        }

        return null;
    }, [form.amount, getPaymentMethod, getCurrencyWallet, translate]);

    const isDisabled = useMemo(() => {
        return form.amount === null || renderWarning() !== null || paymentLoading;
    }, [form.amount, renderWarning]);

    const handleResetForm = useCallback(() => {
        dispatch(launchpadPaymentReset());
        dispatch(resetEstimateBonus());
    }, []);

    const handleFormSubmit = useCallback(
        (event: React.FormEvent) => {
            event.preventDefault();
            if (isDisabled) {
                return;
            }
            // handle Modal payment state
            dispatch(
                launchpadPaymentPost({
                    projectId: form.projectId,
                    paymentMethodId: form.paymentMethodId,
                    paymentAmount: form.amount,
                }),
            );
            handleResetForm();

            goToHistory && goToHistory();
        },
        [form, isDisabled],
    );

    const handleCloseModal = useCallback(() => {
        onClose();
        handleResetForm();
    }, []);

    const renderTabBody = () => {
        if (paymentError) {
            return <Error messenge={paymentError.message} />;
        }
        return (
            <div className='launchpad-detail-register-mobile__content'>
                <div className='launchpad-detail-register-mobile__list'>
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
                    <form className='launchpad-detail-register-mobile__form'>
                        <label htmlFor='amount' className='launchpad-detail-register-mobile__label'>
                            {translate('page.mobile.launchpad.label.amount')}
                        </label>
                        <ul className='launchpad-detail-register-mobile__form__amount'>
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
                                    {formatNumber(getPaymentMethod?.maxAmount, PRESALE_DECIMAL)}{' '}
                                    {getPaymentMethod?.paymentToken?.toUpperCase()}
                                </span>
                            </li>
                        </ul>

                        <div className='launchpad-detail-register-mobile__input-group'>
                            <input
                                type='number'
                                id='amount'
                                className='launchpad-detail-register-mobile__input'
                                placeholder={`Buy ${launchpadDetail?.tokenId?.toUpperCase()}`}
                                value={form?.amount ?? ''}
                                onChange={e => handleInputChange('amount', e?.target?.value)}
                            />
                            <button
                                type='button'
                                className='launchpad-detail-register-mobile__max-button'
                                onClick={handleMaxButtonClick}
                            >
                                {getCurrencyWallet && getCurrencyWallet.currency?.toUpperCase()}{' '}
                                <span className='launchpad-detail-register-mobile__max-button--hightline'>
                                    {translate('page.mobile.launchpad.button.max')}
                                </span>
                            </button>
                        </div>
                        {renderWarning()}
                        {getCurrencyWallet && (
                            <Link
                                to={`/wallets/deposit/coin/${getCurrencyWallet.currency?.toUpperCase()}`}
                                className='launchpad-detail-register-mobile__balance'
                            >
                                {translate('page.mobile.launchpad.label.available')}{' '}
                                <span>
                                    {formatNumber(getCurrencyWallet?.balance, PRESALE_DECIMAL)}{' '}
                                    {getCurrencyWallet?.currency?.toUpperCase()}
                                </span>
                                <img src={AddBalanceIcon} alt='Mecacex-checkIcon' />
                            </Link>
                        )}
                        <div className='launchpad-detail-register-mobile__summary'>
                            <div className='launchpad-detail-register-mobile__summary-bonus'>
                                <div className='launchpad-detail-register-mobile__summary-bonus__container'>
                                    <p className='launchpad-detail-register-mobile__summary-bonus-title'>
                                        {translate('page.mobile.launchpad.summary.calculate')}
                                    </p>
                                </div>
                                <p className='launchpad-detail-register-mobile__summary-bonus-amount lb--hight-light'>
                                    {estimate?.calculatedTokens
                                        ? `${
                                              formatNumber(estimate?.calculatedTokens) || 0
                                          } ${launchpadDetail?.tokenId?.toUpperCase()}`
                                        : '---'}
                                </p>
                            </div>
                            <div className='launchpad-detail-register-mobile__summary-bonus'>
                                <div className='launchpad-detail-register-mobile__summary-bonus__container'>
                                    <p className='launchpad-detail-register-mobile__summary-bonus-title'>
                                        {translate('page.mobile.launchpad.summary.bonus')}
                                    </p>
                                </div>
                                <p className='launchpad-detail-register-mobile__summary-bonus-amount lb--primary'>
                                    {estimate?.totalBonus
                                        ? `${formatNumber(
                                              estimate?.totalBonus,
                                          )} ${launchpadDetail?.tokenId?.toUpperCase()}`
                                        : '---'}
                                </p>
                            </div>
                            <div className='launchpad-detail-register-mobile__summary-bonus'>
                                <div className='launchpad-detail-register-mobile__summary-bonus__container'>
                                    <p className='launchpad-detail-register-mobile__summary-bonus-title'>
                                        {translate('page.mobile.launchpad.summary.total')}
                                    </p>
                                </div>
                                <p className='launchpad-detail-register-mobile__summary-bonus-amount lb--white'>
                                    {estimate?.totalReceived
                                        ? `${formatNumber(
                                              estimate.totalReceived,
                                          )} ${launchpadDetail?.tokenId?.toUpperCase()}`
                                        : '---'}
                                </p>
                            </div>
                        </div>
                        {isLogin ? (
                            <button
                                type='submit'
                                className={`launchpad-detail-register-mobile__submit-button ${
                                    isDisabled
                                        ? 'launchpad-detail-register-mobile__submit-button--disabled'
                                        : ''
                                }`}
                                disabled={isDisabled}
                                onClick={handleFormSubmit}
                            >
                                {translate('page.mobile.launchpad.button.confirm')}
                                {paymentLoading && <AiOutlineLoading/>}
                            </button>
                        ) : (
                            <Link
                                to='/login'
                                className='launchpad-detail-register-mobile__submit-button'
                            >
                                {translate('page.mobile.launchpad.button.login')}
                            </Link>
                        )}
                    </form>
                ) : null}
            </div>
        );
    };

    return (
        <div className={`bg ${isOpen ? 'active' : ''}`}>
            <div className={`launchpad-detail-register-mobile__modal ${isOpen ? 'active' : ''}`}>
                <div className='launchpad-detail-register-mobile__modal__header'>
                    <h2>{translate('page.mobile.launchpad.title')}</h2>
                    <div onClick={handleCloseModal}>
                        <CloseIcon />
                    </div>
                </div>
                <div className='launchpad-detail-register-mobile'>{renderTabBody()}</div>
            </div>
        </div>
    );
};

export default React.memo(FormTrade);
