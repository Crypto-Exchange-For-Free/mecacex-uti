import React from 'react';
import { NewModal } from 'components';
import { useTranslate } from 'hooks/useTranslate';
import { modalDelete } from 'modules/public/modal';
import { useDispatch, useSelector } from 'react-redux';
import { selectModalState } from '../../modules/public/modal/selectors';
import { KeyLanguage } from 'translations';
import AppButton from 'components/AppButton/AppButton';

export const ModalContainer = () => {
    const dispatch = useDispatch();

    const t = useTranslate();

    const { show, message, bodyContent, type, titleModal } = useSelector(selectModalState);

    const handleClose = () => {
        dispatch(modalDelete());
    };

    const renderBodyContent = () => {
        if (message) {
            return (
                <div className='modal-container-body d-flex justify-content-center align-items-center text-white flex-column'>
                    <div className='modal-container-body-content'>{t(message as KeyLanguage)}</div>
                    <div className='modal-container-body-button mt-2'>
                        <AppButton variant='primary' onClick={handleClose}>
                            {t('modal.container.button.close')}
                        </AppButton>
                    </div>
                </div>
            );
        }
        return bodyContent;
    };
    return (
        <NewModal
            backdrop='static'
            show={show}
            type={type}
            titleModal={titleModal}
            bodyModal={renderBodyContent()}
            onHide={handleClose}
        />
    );
};
