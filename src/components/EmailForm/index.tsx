import cr from 'classnames';
import { FormInput } from '../../components';
import * as React from 'react';
import { Button } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { CloseIcon } from '../../assets/images/CloseIcon';
import { EMAIL_REGEX } from '../../helpers';
import { selectMobileDeviceState } from '../../modules/public/globalSettings';
import { GeetestCaptchaResponse, selectConfigs } from 'modules';
import ReCAPTCHA, { ReCAPTCHAProps } from 'react-google-recaptcha';
import { GeeTestCaptcha, GeetestCaptcha } from 'containers';
import { useTranslate } from 'hooks/useTranslate';

export interface EmailFormProps {
	title?: string;
	buttonLabel?: string;
	errorMessage?: string;
	isLoading?: boolean;
	OnSubmit: () => void;
	className?: string;
	emailLabel?: string;
	email: string;
	message: string;
	emailError: string;
	emailFocused: boolean;
	placeholder?: string;
	validateForm: () => void;
	handleInputEmail: (value: string) => void;
	handleFieldFocus: () => void;
	handleReturnBack: () => void;
	hasCaptcha?: boolean;
}

const initialCaptcha = {
	reCaptchaSuccess: false,
	geetestCaptchaSuccess: false,
	shouldGeetestReset: false,
	captcha_response: '' as string | GeetestCaptchaResponse,
};

const EmailForm = React.memo((props: EmailFormProps) => {
	const isMobileDevice = useSelector(selectMobileDeviceState);
	const configsCaptcha = useSelector(selectConfigs);
	const reCaptchaRef = React.createRef<ReCAPTCHA>();
	const geetestCaptchaRef = React.createRef<GeeTestCaptcha>();
	const translate = useTranslate();

	const [captchaState, setCaptchaState] = React.useState(initialCaptcha);

	const handleReCaptchaSuccess: ReCAPTCHAProps['onChange'] = value => {
		setCaptchaState(prevState => ({
			...prevState,
			reCaptchaSuccess: true,
			captcha_response: value ?? '',
		}));
	};

	const handleGeetestCaptchaSuccess = (value: GeetestCaptchaResponse | undefined) => {
		setCaptchaState(prevState => ({
			...prevState,
			geetestCaptchaSuccess: true,
			captcha_response: value ?? '',
			shouldGeetestReset: false,
		}));
	};

	const renderCaptcha = () => {
		switch (configsCaptcha.captcha_type) {
			case 'recaptcha':
				if (configsCaptcha.captcha_id) {
					return (
						<div className="cr-sign-up-form__recaptcha">
							<ReCAPTCHA ref={reCaptchaRef} sitekey={configsCaptcha.captcha_id} onChange={handleReCaptchaSuccess} />
						</div>
					);
				}
				return null;
			case 'geetest':
				return (
					<GeetestCaptcha
						ref={geetestCaptchaRef}
						shouldCaptchaReset={captchaState.shouldGeetestReset}
						onSuccess={handleGeetestCaptchaSuccess}
					/>
				);
			default:
				return null;
		}
	};
	const { title, buttonLabel, isLoading, emailLabel, message, email, emailFocused, emailError } = props;

	const handleCancel = () => {
		props.handleReturnBack();
	};

	const handleSubmitForm = () => {
		props.OnSubmit();
	};

	const hasAcceptedCaptcha = () => {
		if (!props.hasCaptcha) {
			return true;
		}
		let passedCaptcha = false;

		if (configsCaptcha.captcha_type === 'recaptcha' && captchaState.captcha_response) {
			passedCaptcha = true;
		}
		if (configsCaptcha.captcha_type === 'geetest' && captchaState.geetestCaptchaSuccess) {
			passedCaptcha = true;
		}

		return passedCaptcha;
	};
	const isValidForm = () => {
		const isEmailValid = email.match(EMAIL_REGEX);

		return Boolean(email && isEmailValid);
	};

	const handleClick = (label?: string, e?: React.MouseEvent<HTMLElement, MouseEvent>) => {
		if (e) {
			e.preventDefault();
		}
		if (!isValidForm()) {
			props.validateForm();
		} else {
			handleSubmitForm();
		}

		setCaptchaState({
			...initialCaptcha,
		});
		if (reCaptchaRef.current) reCaptchaRef.current.reset();
		if (geetestCaptchaRef.current) {
			setCaptchaState(props => ({
				...props,
				shouldGeetestReset: true,
			}));
		}
	};
	const emailGroupClass = cr('cr-email-form__group');

	return (
		<form>
			<div className="cr-email-form">
				{!isMobileDevice && (
					<div className="cr-email-form__options-group">
						<div className="cr-email-form__option">
							<div className="cr-email-form__option-inner">
								{title || 'Reset Password'}
							</div>
						</div>
					</div>
				)}
				<div className="cr-email-form__form-content">
					<div className="cr-email-form__form-content__note">
						<div className="cr-email-form__form-content__note__icon">i</div>
						<div className="cr-email-form__form-content__note__message">
							{translate('page.forgotPassword.warningMessage')}
						</div>
					</div>
					<div className="cr-email-form__header">{emailLabel}</div>
					<div className={emailGroupClass}>
						<FormInput
							type="email"
							label={emailLabel || 'Email'}
							placeholder={message}
							defaultLabel="Email"
							handleChangeInput={props.handleInputEmail}
							inputValue={email}
							handleFocusInput={props.handleFieldFocus}
							classNameLabel="cr-email-form__label"
							classNameInput="cr-email-form__input"
							autoFocus={true}
						/>
						{emailError && <div className="cr-email-form__error">{emailError}</div>}

						{props.hasCaptcha && (
							<div
								style={{
									margin: '10px 0px',
								}}
							>
								{renderCaptcha()}
							</div>
						)}
					</div>

					<div className="cr-email-form__button-wrapper">
						<Button
							style={{
								background: 'var(--main-color)',
								border: 'none',
								outline: 'none',
								borderRadius: '23.5px',
								fontSize: 16,
								fontWeight: 700,
								padding: 8,
							}}
							block={true}
							type="button"
							// disabled={isLoading || !hasAcceptedCaptcha() || !email.match(EMAIL_REGEX)}
							onClick={e => handleClick(undefined, e)}
							size="lg"
							variant="primary"
						>
							{isLoading ? 'Loading...' : buttonLabel ? buttonLabel : translate('page.forgotPassword.send')}
						</Button>
					</div>
				</div>
			</div>
		</form>
	);
});

export { EmailForm };
