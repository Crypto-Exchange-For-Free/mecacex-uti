import { selectVerifyLoading, selectVerifySubmitted, VerifyAccount } from 'modules';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import Stick from './Assets/Check.svg';
import Loading from './Assets/spinner.svg';
import Fail from './Assets/fail.png';
import { useIntl } from 'react-intl';
import _startCase from 'lodash/startCase';
import { format } from 'date-fns';
import { NewModal } from 'components';
import appRouter from 'routes/AppRoute';
import { useTranslate } from 'hooks/useTranslate';

interface VerificationConfirmProps {
    submit: () => void;
    kycData: VerifyAccount;
    isSubmitClicked: boolean;
}
export const MobileVerificationConfirm = (props: VerificationConfirmProps) => {
    const { submit, kycData, isSubmitClicked } = props;
    const {
        nationality,
        fullname,
        date_of_birth,
        residential_address,
        postal_code,
        city,
        document,
        photo_document,
        user_photo,
        document_number,
    } = kycData;

    const translate = useTranslate();
    const [isShowDoneModal, setIsShowDoneModal] = useState(isSubmitClicked);

    useEffect(() => {
        setIsShowDoneModal(isSubmitClicked);
    }, [isSubmitClicked]);

    const isSendVerifyKycLoading = useSelector(selectVerifyLoading);
    const isVerifyKycSubmitted = useSelector(selectVerifySubmitted);
    const renderButton = () => {
        if (!isSubmitClicked) {
            return (
                <button onClick={submit}>
                    {translate(  'kyc.screen.VerificationConfirm.btn' )}
                </button>
            );
        }
        return null;
    };
    const handleClickDone = () => {
        setIsShowDoneModal(false);
        appRouter.redirectToProfile();
    };
    const renderModal = () => {
        const renderModalBody = () => {
            return (
                <div className='mobile-verification-confirm__modal-body'>
                    {isVerifyKycSubmitted ? (
                        <div className='mobile-verification-confirm__modal-body--success'>
                            <p>
                                {translate( 'page.mobile.kyc.confirm.done' )}
                            </p>
                            <img src={Stick} alt='sent' />
                            <div>
                                <div className='mobile-verification-confirm__body__heading'>
                                {translate(  'kyc.screen.VerificationConfirm.heading.1' )}
                                </div>
                                <div className='mobile-verification-confirm__body__desc'>
                                      {translate( 'kyc.screen.VerificationConfirm.desc' )}
                                </div>
                            </div>
                            <button onClick={handleClickDone}>
                            {translate(  'page.mobile.kyc.confirm.btn.done' )}
                            </button>
                        </div>
                    ) : (
                        <div className='mobile-verification-confirm__modal-body--failed d-flex justify-items-center align-items-center flex-column'>
                            <img width='100px' height='100px' src={Fail} alt='fail' />
                            <div className='mobile-verification-confirm__body__heading'>
                                 {translate(   'kyc.screen.VerificationConfirm.heading.2' )}
                            </div>
                            <button onClick={handleClickDone}>
                            {translate( 'page.mobile.kyc.confirm.btn.back' )}
                            </button>
                        </div>
                    )}
                </div>
            );
        };

        if (isSubmitClicked) {
            if (isSendVerifyKycLoading) {
                return <img src={Loading} alt='loading' />;
            } else {
                return (
                    <NewModal
                        className='kyc-confirm-modal'
                        show={isShowDoneModal}
                        titleModal={<></>}
                        bodyModal={renderModalBody()}
                    />
                );
            }
        }
        return null;
    };
    const renderConfirmText = () => {
        const getTextIfMissing = (text: string) => {
            if (text) {
                return <span>{text}</span>;
            }
            return (
                <span className='text-danger'>
                      {translate( 'kyc.screen.VerificationConfirm.Missing' )}
                </span>
            );
        };
        return (
            <div>
                <div className='mobile-verification-confirm__body___info-item'>
                    <p>
                    {translate( 'kyc.screen.verify.title.1' )}
                    </p>
                    <div className='d-flex justify-content-between'>
                        <h5>
                        {translate( 'kyc.screen.VerificationConfirm.Nationality' )}
                            :{' '}
                        </h5>
                        <h5>{getTextIfMissing(nationality)}</h5>
                    </div>
                    <div className='d-flex justify-content-between'>
                        <h5>
                            {translate( 'kyc.screen.VerificationConfirm.FullName' )} : {' '}    
                        </h5>
                        <h5>{getTextIfMissing(fullname)}</h5>
                    </div>
                    <div className='d-flex justify-content-between'>
                        <h5>
                             {translate( 'kyc.screen.VerificationConfirm.BirthDay' )} : {' '}
                        </h5>
                        <h5>
                            <span>
                                {date_of_birth ? (
                                    format(new Date(date_of_birth), 'yyyy-MM-dd')
                                ) : (
                                    <span className='text-danger'>
                                         {translate( 'kyc.screen.VerificationConfirm.Missing' )}
                                    </span>
                                )}
                            </span>
                        </h5>
                    </div>
                    <div className='d-flex justify-content-between'>
                        <h5>
                            {translate( 'kyc.screen.VerificationConfirm.ResidentialAddress' )} : {' '}
                        </h5>
                        <h5>{getTextIfMissing(residential_address)}</h5>
                    </div>
                    <div className='d-flex justify-content-between'>
                        <h5>
                            {translate(  'kyc.screen.VerificationConfirm.City' ) }:
                        </h5>
                        <h5>{getTextIfMissing(city)}</h5>
                    </div>

                    <div className='d-flex justify-content-between'>
                        <h5>
                             {translate(  'kyc.screen.VerificationConfirm.PostalCode' ) }:
                            :{' '}
                        </h5>
                        <h5>{getTextIfMissing(postal_code)}</h5>
                    </div>
                </div>

                <div className='mobile-verification-confirm__body___info-item'>
                    <p>
                         {translate(  'kyc.screen.VerificationConfirm.proof' ) }
                    </p>
                    <div className='d-flex justify-content-between'>
                        <h5>
                             {translate( 'kyc.screen.VerificationConfirm.DocumentType' ) }
                            :{' '}
                        </h5>
                        <h5> {getTextIfMissing(_startCase(document))}</h5>
                    </div>
                    <div className='d-flex justify-content-between'>
                        <h5>{`${_startCase(document)} Number`}: </h5>
                        <h5>{getTextIfMissing(document_number)}</h5>
                    </div>
                    <div className='d-flex flex-row justify-content-between'>
                        <div>
                            <h5> {translate( 'kyc.screen.VerificationConfirm.DocumentPhoto' ) } : {' '} </h5>
                            <img
                                width='150px'
                                height='100px'
                                src={photo_document}
                                alt='photo_document'
                            />
                        </div>

                        <div>
                            <h5 className='text-right'>
                                {translate('kyc.screen.VerificationConfirm.SeflfiePhoto' ) }
                                :{' '}
                            </h5>
                            <img width='150px' height='100px' src={user_photo} alt='user_photo' />
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className='mobile-verification-confirm mb-5'>
            <h2 className='mb-3'>
                {translate( 'kyc.screen.VerificationConfirm.Apply' ) }
            </h2>
            <div className='d-flex justify-content-center'>{renderModal()}</div>
            <div className='mobile-verification-confirm__body'>
                {renderConfirmText()}
                {renderButton()}
            </div>
        </div>
    );
};
