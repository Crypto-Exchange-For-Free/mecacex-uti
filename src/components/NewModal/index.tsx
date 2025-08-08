import { Image } from 'antd';
import classNames from 'classnames';
import * as React from 'react';
import { Modal, ModalProps } from 'react-bootstrap';
import Warning from './assets/Warning.svg';
import Security from './assets/Security.svg';
import Confirm from './assets/Confirmation.svg';
import { useTranslate } from 'hooks/useTranslate';

export type cellData = string | number | React.ReactNode | undefined;
export type ModalType = 'default' | 'info' | 'warning' | 'security' | 'confirm';

export interface NewModalProps {
    titleModal: cellData;
    bodyModal: cellData;
    isMobileDevice?: boolean;
    type?: ModalType;
    className?: string;
    confirmationText?: string;
    show?: boolean;
    onHide?: () => void;
}

type Props = NewModalProps & ModalProps;

export const NewModal: React.FC<Props> = ({
    titleModal,
    bodyModal,
    type = 'default',
    isMobileDevice = false,
    className,
    confirmationText,
    ...res
}) => {
    const ModalClassName = classNames('td-cpn__modal', className);
    const translate = useTranslate();

    const renderHeaderByType = () => {
        switch (type) {
            case 'warning':
                return (
                    <Modal.Header className='new__modal-header-none' closeButton>
                        <Image src={Warning} preview={false} />
                    </Modal.Header>
                );
            case 'info':
                return <Modal.Header className='new__modal-header-none' closeButton></Modal.Header>;
            case 'security':
                return (
                    <Modal.Header className='new__modal-header-none' closeButton>
                        <Image src={Security} preview={false} />
                    </Modal.Header>
                );
            case 'confirm':
                return (
                    <Modal.Header
                        className='new__modal-header-none new__modal-header-none--confirm'
                        closeButton
                    >
                        <Image src={Confirm} preview={false} />
                        <p>
                            {confirmationText ||
                                translate('page.body.wallets.tabs.withdraw.modal.confirmation')}
                        </p>
                    </Modal.Header>
                );
            default:
                return (
                    <Modal.Header className='new__modal-header' closeButton>
                        <Modal.Title>{titleModal}</Modal.Title>
                    </Modal.Header>
                );
        }
    };

    return (
        <Modal
            className={ModalClassName}
            animation={false}
            aria-labelledby='contained-modal-title-vcenter'
            centered
            {...res}
        >
            <div className='border-custom'></div>
            {renderHeaderByType()}
            <Modal.Body>{bodyModal}</Modal.Body>
        </Modal>
    );
};
