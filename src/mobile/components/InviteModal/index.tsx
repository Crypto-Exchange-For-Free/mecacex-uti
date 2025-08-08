import React, { useCallback, useMemo } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { useTranslate } from 'hooks/useTranslate';
import { FacebookIcon, TelegramIcon, TwitterIcon, CloseIcon } from 'assets/icons';
import popupref from 'assets/images/referral/popup-ref.svg';

interface InviteModalMobileProps {
    url: string;
    text: string;
    open: boolean;
    setOpen: (open: boolean) => void;
}

const InviteModalMobile: React.FC<InviteModalMobileProps> = ({ url, text, open, setOpen }) => {
    const translate = useTranslate();
    const openShareWindow = useCallback((shareUrl: string) => {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }, []);

    const inviteButtons = useMemo(
        () => [
            {
                url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    url,
                )}&quote=${encodeURIComponent(text)}`,
                label: 'Facebook',
                className: 'invite-modal-mobile__button--facebook',
            },
            {
                url: `https://t.me/share/url?url=${encodeURIComponent(
                    url,
                )}&text=${encodeURIComponent(text)}`,

                label: 'Telegram',
                className: 'invite-modal-mobile__button--telegram',
            },
            {
                url: `https://wa.me/?text=${encodeURIComponent(text)} ${encodeURIComponent(url)}`,

                label: 'WhatsApp',
                className: 'invite-modal-mobile__button--whatsapp',
            },
            {
                url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(
                    url,
                )}&text=${encodeURIComponent(text)}`,

                label: 'Twitter',
                className: 'invite-modal-mobile__button--twitter',
            },
        ],
        [url, text],
    );

    return (
        <div className={`invite-modal-mobile-overlay ${open ? '' : 'hidden'}`}>
            <div className='invite-modal-mobile'>
                <div className='invite-modal-mobile__container'>
                    <div className='invite-modal-mobile__body'>
                        <img src={popupref} alt='' className='invite-modal-mobile__image' />
                        <div className='invite-modal-mobile__content'>
                            <h3>{translate('page.profile.referral.invite')}</h3>
                            <div className='invite-modal-mobile__buttons'>
                                {inviteButtons.map((button, index) => (
                                    <button
                                        key={index}
                                        onClick={() => openShareWindow(button.url)}
                                        className={`invite-modal-mobile__button`}
                                    >
                                        {button.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <button className='invite-modal-mobile__close' onClick={() => setOpen(false)}>
                            <CloseIcon />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default React.memo(InviteModalMobile);
