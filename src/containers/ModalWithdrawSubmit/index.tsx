import * as React from 'react';
import { Button } from 'react-bootstrap';
import { FormattedMessage, injectIntl } from 'react-intl';
import { NewModal } from '../../components';
import { IntlProps } from '../../index';
import { Modal as MobileModal } from '../../mobile/components/Modal';
import ConfirmImage from 'assets/images/Confirmation.svg';
import { upperCase } from 'lodash';

interface ModalWithdrawSubmitProps {
	currency: string;
	onSubmit: () => void;
	show: boolean;
	isMobileDevice?: boolean;
}

type Props = ModalWithdrawSubmitProps & IntlProps;

class ModalWithdrawSubmitComponent extends React.Component<Props> {
	public translate = (e: string) => {
		return this.props.intl.formatMessage({ id: e });
	};

	public render() {
		const { show, isMobileDevice } = this.props;

		return isMobileDevice ? (
            <NewModal
                type='default'
                titleModal={""}
                bodyModal={this.renderBodyModalSubmit()}
                show={show}
                onHide={this.props.onSubmit}
            />
		) : (
			<NewModal
                type='default'
                titleModal={this.renderHeaderModalSubmit()}
                bodyModal={this.renderBodyModalSubmit()}
				show={show}
                onHide={this.props.onSubmit}
			/>
		);
	}

	private renderHeaderModalSubmit = () => {
		return (
			<div className="pg-exchange-modal-submit-header">
				<FormattedMessage id="page.modal.withdraw.success" />
			</div>
		);
	};

	private renderBodyModalSubmit = () => {
		return (
			<div className="pg-exchange-modal-submit-body modal-body__withdraw-submit text-center">
                <img src={ConfirmImage} style={{ width: 100 }} />
                <div className='mt-4' style={{ fontSize: "var(--fs-subtitle)", color: "var(--system-text-white-color)" }}>
                    {upperCase(this.translate('page.modal.withdraw.success')) + '\!'}
                </div>
				<div
                    className='mt-3 mb-1'
                    style={{ fontSize: 'var(--fs-text)' }}
                >{this.translate('page.modal.withdraw.success.message.content')}</div>
                <button
					style={{
						background: 'var(--main-color)',
						borderRadius: '12px',
                        fontSize: 'var(--fs-text)',
                        width: "45%",
                        padding: "10px 0",
					}}
					className="btn btn-primary mt-3"
					onClick={this.props.onSubmit}
				>
					{this.translate('page.modal.withdraw.success.button')}
				</button>
			</div>
		);
	};

	private renderFooterModalSubmit = () => {
		return (
			<div className="pg-exchange-modal-submit-footer modal-footer__withdraw-submit">
				<Button
					style={{
						background: 'var(--main-color)',
						borderRadius: '12px',
					}}
					block={true}
					className="btn-block mr-1 mt-1 btn-lg"
					onClick={this.props.onSubmit}
					size="lg"
					variant="primary"
				>
					{this.translate('page.modal.withdraw.success.button')}
				</Button>
			</div>
		);
	};
}

export const ModalWithdrawSubmit = injectIntl(ModalWithdrawSubmitComponent);
