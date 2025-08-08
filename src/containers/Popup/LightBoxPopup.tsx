import React, { useState } from 'react';
import { IPopup } from 'modules/plugins/popup';
import { FiX } from 'react-icons/fi';
import { useTranslate } from 'hooks/useTranslate';

interface LightBoxPopupProps {
    popup: IPopup;
    onClose: (doNotShowAgain?: boolean) => void;
}

export const LightBoxPopup: React.FC<LightBoxPopupProps> = ({ popup, onClose }) => {
    const translate = useTranslate();
    const { title, body, buttonText, imageUrl, buttonUrl, closeOnOverlayClick } = popup;

    const [doNotShow, setDoNotShow] = useState(false);

    const handleClose = () => {
        onClose(doNotShow);
    };

    const handleOverlayClick = () => {
        if (closeOnOverlayClick) handleClose();
    };

    const handleActionClick = () => {
        if (buttonUrl) {
            window.open(buttonUrl, '_blank');
        }
        handleClose();
    };

    return (
        <div className='popup-backdrop d-flex justify-content-center align-items-center'>
            {/* Overlay */}
            <div className='popup-overlay' onClick={handleOverlayClick} />

            {/* Modal */}
            <div className='popup-container card shadow-lg border-0 position-relative'>
                {/* Close button */}
                <button
                    type='button'
                    className='custom-close-button'
                    aria-label='Close'
                    onClick={handleClose}
                >
                    <FiX size={20} />
                </button>

                {/* Image */}
                {imageUrl && (
                    <img src={imageUrl} alt='Popup' className='card-img-top rounded-top' />
                )}

                <div className='card-body'>
                    <h5 className='card-title'>{title}</h5>

                    {body && (
                        <div
                            className='card-text mb-3'
                            dangerouslySetInnerHTML={{ __html: body }}
                        />
                    )}

                    {/* Optional checkbox */}
                    {Boolean(popup.doNotShowAgain) === true && (
                        <div className='form-check my-3'>
                            <input
                                type='checkbox'
                                id='hideAgainCheckbox'
                                className='form-check-input'
                                checked={doNotShow}
                                onChange={e => setDoNotShow(e.target.checked)}
                            />
                            <label className='form-check-label' htmlFor='hideAgainCheckbox'>
                                {translate('dont_show_again')}
                            </label>
                        </div>
                    )}

                    <div className='text-end'>
                        <button className='btn btn-primary' onClick={handleActionClick}>
                            {buttonText || 'Learn More'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
