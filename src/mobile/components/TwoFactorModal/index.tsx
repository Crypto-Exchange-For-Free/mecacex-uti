import * as React from 'react';
import { useIntl } from 'react-intl';
import { OTPInput } from 'components/OTPInput';
import { NewModal } from 'components';

export const TwoFactorModalComponent = props => {
	const [code2FA, setCode2FA] = React.useState('');
	const intl = useIntl();

	const handleToggle2FA = shouldFetch => {
		props.handleToggle2FA(code2FA, shouldFetch);
		setCode2FA('');
	};
	const renderModalBody = () => {
		const isValid2FA = code2FA.match('^[0-9]{6}$');
		return (
			<>
				<div className="pg-exchange-modal-submit-body pg-exchange-modal-submit-body-2fa">
					<div className="pg-exchange-modal-submit-body-2fa__subtitle">
						<span> {intl.formatMessage({ id: 'page.body.profile.apiKeys.modal.header' })}</span>
						<span>{intl.formatMessage({ id: 'page.mobile.twoFactorModal.subtitle' })}</span>
					</div>
					<div>
						<OTPInput handleChangeInput={setCode2FA} />
					</div>
				</div>
				<div className="pg-exchange-modal-submit-footer-2fa mt-3">
					<button className="w-100 green-btn" disabled={!isValid2FA} onClick={() => handleToggle2FA(true)}>
						{intl.formatMessage({ id: 'page.mobile.twoFactorModal.send' })}
					</button>
				</div>
			</>
		);
	};

	return (
		<div className="td-mobile-two-fa-modal">
			<NewModal
				type="security"
				show={props.showModal}
				onHide={() => handleToggle2FA(false)}
				titleModal={intl.formatMessage({ id: 'page.mobile.twoFactorModal.title' })}
				bodyModal={renderModalBody()}
			></NewModal>
		</div>
	);
};

export const TwoFactorModal = React.memo(TwoFactorModalComponent);
