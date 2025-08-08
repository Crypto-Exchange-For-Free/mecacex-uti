import React, { useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { LoadingGif } from 'components/LoadingGif';
import { NewModal } from 'components/NewModal';
import { useTranslate } from 'hooks/useTranslate';
import isEqual from 'lodash/isEqual';
import { LaunchpadPaymentFetchPayload } from 'modules/plugins/launchpad';
import {
    selectLaunchpadDetailData,
    selectLaunchpadEstimateBonusDetail,
    selectLaunchpadEstimateBonusForm,
    selectLaunchpadPaymentError,
    selectLaunchpadPaymentLoading,
    selectLaunchpadPaymentModal,
} from 'modules/plugins/launchpad/selectors';
import Error from 'plugins/Launchpad/components/Error';

enum PaymentProcessFactory {
    Error = 'error',
    Confirm = 'confirm',
    Completed = 'completed',
}

interface LaunchpadPaymentModalProps {
    onSubmit: ({ paymentAmount, paymentMethodId, projectId }: LaunchpadPaymentFetchPayload) => void;
    onClose: () => void;
}

const LaunchpadPaymentModal: React.FC<LaunchpadPaymentModalProps> = ({ onSubmit, onClose }) => {
    const translate = useTranslate();
    const paymentLoading = useSelector(selectLaunchpadPaymentLoading);
    const paymentError = useSelector(selectLaunchpadPaymentError);
    const modal = useSelector(selectLaunchpadPaymentModal);
    const form = useSelector(selectLaunchpadEstimateBonusForm);
    const estimate = useSelector(selectLaunchpadEstimateBonusDetail);
    const launchpadDetail = useSelector(selectLaunchpadDetailData, isEqual);
    const [isAgreed, setIsAgreed] = useState<boolean>(false);

    const getPaymentMethod = useMemo(() => {
        return launchpadDetail?.paymentMethods?.find(
            item => item.methodId === form.paymentMethodId,
        );
    }, [form.paymentMethodId, launchpadDetail?.paymentMethods]);

    const handlePayment = useCallback(
        (event: React.MouseEvent<HTMLButtonElement>) => {
            event.preventDefault();
            onSubmit({
                projectId: form.projectId,
                paymentMethodId: form.paymentMethodId,
                paymentAmount: Number(form.amount),
            });
        },
        [form.projectId, form.paymentMethodId, form.amount],
    );
    
    const renderModalContent = useMemo(() => {
        if (paymentLoading) {
            return (
                <>
                    <LoadingGif />
                    <p className='payment-modal__loading payment-modal__loading--payment'>
                        {translate('page.launchpad.history.payment')}
                    </p>
                </>
            );
        }

        if (paymentError) {
            return (
                <Error messenge={paymentError.message} />
            );
        }

        switch (modal.view) {
            case PaymentProcessFactory.Confirm:
                return (
                    <div className='payment-modal'>
                        <div className='payment-modal__header'>
                            {translate('page.launchpad.paymentModal.confirm')}
                        </div>
                        <div className='payment-modal__body'>
                            <div className='payment-modal__group'>
                                <div className='payment-modal__group__label'>
                                    {translate('page.launchpad.paymentModal.purchased')}
                                </div>
                                <div className='payment-modal__group__value'>
                                    -<span>{form.amount} </span>
                                    <img
                                        src={getPaymentMethod?.paymentIcon}
                                        alt={getPaymentMethod?.paymentIcon}
                                    />
                                </div>
                            </div>
                            <div className='payment-modal__group'>
                                <div className='payment-modal__group__label'>
                                    {translate('page.launchpad.paymentModal.calculate')}
                                </div>
                                <div className='payment-modal__group__value'>
                                    +{estimate?.calculatedTokens}
                                    <img
                                        src={launchpadDetail?.tokenIcon}
                                        alt={launchpadDetail?.tokenIcon}
                                    />
                                </div>
                            </div>
                            <div className='payment-modal__group'>
                                <div className='payment-modal__group__label'>
                                    {translate('page.launchpad.paymentModal.bonus')}
                                </div>
                                <div className='payment-modal__group__value'>
                                    +{estimate?.totalBonus}
                                    <img
                                        src={launchpadDetail?.tokenIcon}
                                        alt={launchpadDetail?.tokenIcon}
                                    />
                                </div>
                            </div>
                            <div className='payment-modal__group'>
                                <div className='payment-modal__group__label'>
                                    {translate('page.launchpad.paymentModal.received')}
                                </div>
                                <div className='payment-modal__group__value payment-modal__group__value--hightline '>
                                    +{estimate?.totalReceived}
                                    <img
                                        src={launchpadDetail?.tokenIcon}
                                        alt={launchpadDetail?.tokenIcon}
                                    />
                                </div>
                            </div>
                            <div className='payment-modal__agreement'>
                                <input
                                    type='checkbox'
                                    id='agreement'
                                    checked={isAgreed}
                                    onChange={() => setIsAgreed(!isAgreed)}
                                />
                                <label htmlFor='agreement'>
                                    {translate('page.launchpad.paymentModal.agreement')}
                                </label>
                            </div>
                        </div>
                        <button
                            className='payment-modal__button'
                            onClick={handlePayment}
                            disabled={paymentLoading || !isAgreed}
                        >
                            {translate('page.launchpad.button.confirm')}
                        </button>
                    </div>
                );

            default:
                return null;
        }
    }, [
        modal.view,
        form.amount,
        getPaymentMethod?.paymentIcon,
        estimate?.calculatedTokens,
        estimate?.totalBonus,
        estimate?.totalReceived,
        launchpadDetail?.tokenIcon,
        isAgreed,
        handlePayment,
        paymentLoading,
        paymentError?.message,
    ]);

    return (
        <NewModal
            type={modal.type}
            show={modal.hiden}
            onHide={onClose}
            titleModal={translate('page.launchpad.title')}
            bodyModal={renderModalContent}
            confirmationText='Billing'
        />
    );
};

export default React.memo(LaunchpadPaymentModal);
