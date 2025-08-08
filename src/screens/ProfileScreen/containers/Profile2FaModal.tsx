import { NewModal } from 'components';
import { selectMobileDeviceState, selectTwoFactorAuthSuccess, toggle2faFetch } from 'modules';
import React, { useEffect } from 'react';
import { Button } from 'react-bootstrap';
import { FormattedMessage, useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import classnames from 'classnames';
import { OTPInput } from 'components/OTPInput';
import { EnableTwoFactor } from 'containers';
import { MobileEnableTwoFactor } from 'mobile/components/MobileEnable2Fa';
export function Profile2FaModal({
	showModal2Fa,
	setShowModal2Fa,
	otp,
}: {
	showModal2Fa: boolean;
	setShowModal2Fa: any;
	otp: boolean;
}) {
	const dispatch = useDispatch();
	const intl = useIntl();
	const isMobileDevice = useSelector(selectMobileDeviceState);
	const [code2Fa, setCode2Fa] = React.useState('');
	const handleDisable2Fa = () => {
		dispatch(toggle2faFetch({ code: code2Fa, enable: false }));
		setCode2Fa('');
	};
	const success = useSelector(selectTwoFactorAuthSuccess);
	useEffect(() => {
		if (success) {
			setShowModal2Fa(false);
		}
	}, [success, dispatch]);
	function renderBodyModal2Fa() {
		const code2FaClass = classnames('td-email-form__group', 'td-email-form__group--focused');
		const isValid2Fa = code2Fa.match('^[0-9]{6}$');
		const enable2FaModal = !isMobileDevice ? (
			<EnableTwoFactor setShowModal2Fa={setShowModal2Fa} />
		) : (
			<MobileEnableTwoFactor setShowModal2Fa={setShowModal2Fa} />
		);
		return otp ? (
			<form
				className="td-email-form d-flex flex-column justify-content-center align-items-center"
				onSubmit={handleDisable2Fa}
			>
				<div className="two-factor-form_text ">
					<h4>{intl.formatMessage({ id: 'page.password2fa' })}</h4>
					<p>{intl.formatMessage({ id: 'page.password2fa.message' })}</p>
				</div>
				<div className={code2FaClass}>
					<OTPInput handleChangeInput={value => setCode2Fa(value)} />
				</div>


				<Button
					block={true}
					disabled={!isValid2Fa}
					style={{
						background: 'var(--main-color)',
						border: '1px solid #848E9C',
						borderRadius: '23.5px',
					}}
					onClick={handleDisable2Fa}
					className="w-50"
					size="lg"
					variant="primary"
				>
					{intl.formatMessage({
						id: 'page.body.profile.header.account.content.twoFactorAuthentication.disable',
					})}
				</Button>

			</form>
		) : (
			enable2FaModal
		);
	}
	const modalType = otp ? 'security' : 'default';
	return (
		<NewModal
			isMobileDevice={isMobileDevice}
			type={modalType}
			show={showModal2Fa}
			onHide={() => setShowModal2Fa(false)}
			titleModal={
				<FormattedMessage
					id={`${!isMobileDevice ? 'page.mobile.profileLinks.main.2fa' : 'page.mobile.profileLinks.main.2fa.newModal'}`}
				/>
			}
			bodyModal={renderBodyModal2Fa()}
		/>
	);
}
