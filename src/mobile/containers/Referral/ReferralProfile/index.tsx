import React, { useCallback, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { copy } from 'helpers/copy';
import { useTranslate } from 'hooks/useTranslate';
import { alertPush } from 'modules/public/alert';
import { selectUserInfo } from 'modules/user/profile';
import { QRCode } from 'components/QRCode';
import CopyIconSVG from 'assets/images/referral/copyIcon.svg';
import QRIconSVG from 'assets/images/referral/QRIcon.svg';
import ShareIconSVG from 'assets/images/referral/shareIcon.svg';
import InviteModal from 'mobile/components/InviteModal';

const QR_SIZE = 120;

export const ReferralMobileProfile = () => {
    const translate = useTranslate();
    const dispatch = useDispatch();
    const user = useSelector(selectUserInfo);

    const referralLink = useMemo(() => {
        const baseUrl = window.document.location.origin;
        const refUid = user.uid ? `?refid=${user?.uid}` : '';
        return `${baseUrl}/register${refUid}`;
    }, [user.uid]);

    const [modalState, setModalState] = useState<boolean>(false);
    const [qrCodeDisplayStyle, setQrCodeDisplayStyle] = useState('none');

    const handleToggleQrCode = useCallback(() => {
        setQrCodeDisplayStyle(prevState => (prevState.length ? '' : 'none'));
    }, []);

    const handleCopyLink = useCallback(() => {
        copy('referral-link');
        dispatch(alertPush({ message: ['page.copy.text.success'], type: 'success' }));
    }, [dispatch]);

    const handleCopyUid = useCallback(() => {
        copy('referral-uid');
        dispatch(alertPush({ message: ['page.copy.text.success'], type: 'success' }));
    }, [dispatch]);

    const handleOpenModal = useCallback(() => {
        setModalState(true);
    }, []);

    return (
        <div className='referral-mobile-content w-100'>
            <div className='referral-mobile-content__item'>
                <div className='referral-mobile-content__item__data-field__tag'>
                    {translate('page.profile.referral.id.text')}
                </div>
                <div className='referral-mobile-content__item__data-field'>
                    <input
                        className='referral-mobile-content__item__data-field__content'
                        type='text'
                        readOnly={true}
                        defaultValue={user?.uid || ''}
                        id='referral-uid'
                    />
                    <div
                        className='referral-mobile-content__item__button--primary'
                        onClick={handleCopyUid}
                    >
                        <img src={CopyIconSVG} alt='image' />
                    </div>
                </div>
            </div>
            <div className='referral-mobile-content__item'>
                <div className='referral-mobile-content__item__data-field__tag'>
                    {translate('page.profile.referral.link.text')}
                </div>
                <div className='referral-mobile-content__item__data-field'>
                    <input
                        className='referral-mobile-content__item__data-field__content'
                        type='text'
                        readOnly={true}
                        defaultValue={referralLink}
                        id='referral-link'
                    />
                    <div
                        className='referral-mobile-content__item__button--primary'
                        onClick={handleCopyLink}
                    >
                        <img src={CopyIconSVG} alt='copy-icon' />
                    </div>
                </div>
            </div>
            <div className='referral-mobile-content__item referral-mobile-content__item--row'>
                <div className='referral-mobile-content__item__invite' onClick={handleOpenModal}>
                    {translate('page.profile.referral.invite.text')}
                </div>
                <div className='referral-mobile-content__item__button' onClick={handleToggleQrCode}>
                    <img src={QRIconSVG} alt='qr-code' />
                    <div
                        className='referral-mobile-content__item__button__qr-code'
                        style={{ display: qrCodeDisplayStyle }}
                    >
                        <QRCode dimensions={QR_SIZE} data={referralLink} />
                    </div>
                </div>
                <div className='referral-mobile-content__item__button' onClick={handleOpenModal}>
                    <img src={ShareIconSVG} alt='share-icon' />
                </div>
            </div>
            <InviteModal
                open={modalState}
                setOpen={setModalState}
                url={referralLink || ''}
                text={''}
            />
        </div>
    );
};
