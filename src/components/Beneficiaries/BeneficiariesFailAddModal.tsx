import classnames from 'classnames';
import { History } from 'history';
import * as React from 'react';
import { Button } from 'react-bootstrap';
import { injectIntl } from 'react-intl';
import { RouteProps, withRouter } from 'react-router-dom';
import { Link } from 'components/Link';
import { IntlProps } from '../../index';
import { Modal } from '../../mobile/components/Modal';
import { NewModal } from 'components/NewModal';

interface OwnProps {
    handleToggleFailModal: () => void;
    history: History;
    isMobileDevice?: boolean;
}

type Props = OwnProps & IntlProps & RouteProps;

class BeneficiariesFailAddModalComponent extends React.Component<Props> {
    public render() {
        return this.props.isMobileDevice ? (
            <Modal
                isOpen
                onClose={this.props.handleToggleFailModal}
                title={this.translate('page.body.wallets.beneficiaries.failAddModal.content')}
            >
                {this.renderContent()}
            </Modal>
        ) : (
            this.renderContent()
        );
    }

    public ModalHeader = () => (
        <div className='cr-email-form__options-group'>
            <div className='cr-email-form__option'>
                <div className='cr-email-form__option-inner'>
                    {this.translate('page.body.wallets.beneficiaries.failAddModal.header')}
                    <span
                        className='cr-email-form__option-inner__close'
                        onClick={() => {
                            this.props.handleToggleFailModal();
                        }}
                    >
                        ✖
                    </span>
                </div>
            </div>
        </div>
    );

    public ModalBody = () => (
        <div className='cr-email-form__form-content'>
            <span className='cr-email-form__form-content__info'>
                {this.translate('page.body.wallets.beneficiaries.failAddModal.content')}
            </span>
            <div className='cr-email-form__button-wrapper'>
                <Link to='/profile/kyc/verify'>
                    <Button
                        style={{
                            background: 'var(--main-color)',
                            borderRadius: '23.5px',
                        }}
                        size='lg'
                        variant='primary'
                        className='cr-email-form__button-wrapper__btn'
                    >
                        {this.translate('page.body.wallets.beneficiaries.failAddModal.button')}
                    </Button>
                </Link>
            </div>
        </div>
    );

    private renderContent = () => {
        const className = classnames('beneficiaries-fail-modal', {
            'cr-modal': !this.props.isMobileDevice,
        });

        return this.props.isMobileDevice ? (
            <div className={className}>
                <div className='cr-email-form'>
                    {this.ModalHeader()}
                    {this.ModalBody()}
                </div>
            </div>
        ) : (
            <NewModal
                className='beneficiaries-confirmation-modal__wrapper'
                type='default'
                show
                onHide={this.props.handleToggleFailModal}
                titleModal={this.translate('page.body.wallets.beneficiaries.failAddModal.header')}
                bodyModal={this.ModalBody()}
            />
        );
    };

    private translate = (id: string) => this.props.intl.formatMessage({ id });
}

// tslint:disable-next-line:no-any
export const BeneficiariesFailAddModal = withRouter(
    injectIntl(BeneficiariesFailAddModalComponent) as any,
) as any;
