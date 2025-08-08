import { LockFilled } from '@ant-design/icons';
import cr from 'classnames';
import * as React from 'react';
import { Button } from 'react-bootstrap';
import { useIntl } from 'react-intl';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router';
import { FormInput } from '..';
import { EMAIL_REGEX } from '../../helpers';
import { selectMobileDeviceState } from '../../modules/public/globalSettings';
import './style.css';

export interface LogInProps {
	labelSignIn?: string;
	labelSignUp?: string;
	emailLabel?: string;
	passwordLabel?: string;
	receiveConfirmationLabel?: string;
	forgotPasswordLabel?: string;
	isLoading?: boolean;
	title?: string;
	onForgotPassword: (email?: string) => void;
	onConfirmationResend?: (email?: string) => void;
	onSignUp: () => void;
	onSignIn: () => void;
	className?: string;
	image?: string;
	email: string;
	emailError: string;
	password: string;
	passwordError: string;
	emailFocused: boolean;
	emailPlaceholder: string;
	passwordFocused: boolean;
	passwordPlaceholder: string;
	isFormValid: () => void;
	refreshError: () => void;
	handleChangeFocusField: (value: string) => void;
	changePassword: (value: string) => void;
	changeEmail: (value: string) => void;
	renderCaptcha: JSX.Element | null;
	geetestCaptchaSuccess: boolean;
	captcha_response: string | undefined;
	reCaptchaSuccess: boolean;
	captchaType: 'recaptcha' | 'geetest' | 'none';
}

const Login = React.memo((props: LogInProps) => {
	const {
		email,
		emailError,
		emailPlaceholder,
		password,
		passwordError,
		passwordPlaceholder,
		isLoading,
		onSignUp,
		image,
		labelSignIn,
		// labelSignUp,
		emailLabel,
		passwordLabel,
		emailFocused,
		passwordFocused,
	} = props;

	const isMobileDevice = useSelector(selectMobileDeviceState);
	const history = useHistory();
	const intl = useIntl();
	const isValidForm = () => {
		const isEmailValid = props.email.match(EMAIL_REGEX);

		return props.email && isEmailValid && props.password;
	};

	const handleChangeEmail = (value: string) => {
		props.changeEmail(value.toLowerCase());
	};

	const handleChangePassword = (value: string) => {
		props.changePassword(value);
	};

	const handleFieldFocus = (field: string) => {
		props.handleChangeFocusField(field);
	};

	const handleSubmitForm = () => {
		props.refreshError();
		props.onSignIn();
	};

	const handleValidateForm = () => {
		props.isFormValid();
	};

	const handleClick = (label?: string, e?: React.FormEvent<HTMLInputElement>) => {
		if (e) {
			e.preventDefault();
		}
		if (!isValidForm()) {
			handleValidateForm();
		} else {
			handleSubmitForm();
		}
	};

	const handleEnterPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
		if (event.key === 'Enter') {
			event.preventDefault();

			!disableButton() && handleClick();
		}
	};

	const renderForgotButton = (
		<div
			className="cr-sign-in-form__bottom-section"
			style={{
				display: 'flex',
				flexDirection: 'row',
				justifyContent: 'space-between',
				alignItems: 'center',
			}}
		>
			<div
				id="click-to-forgot-password"
				className="cr-sign-in-form__bottom-section-password"
				onClick={() => props.onForgotPassword(email)}
			>
				{props.forgotPasswordLabel || intl.formatMessage({ id: 'page.login.forgotYourPassword' })}
			</div>
			<div id="click-to-register" className="cr-sign-in-form__bottom-section-register" onClick={onSignUp}>
				{intl.formatMessage({ id: 'page.login.freeRegister' })}
			</div>
		</div>
	);

	const renderRegister = (
		<div className="pg-sign-in-screen__register">
			<span>
				{intl.formatMessage({ id: 'page.header.signIN.noAccountYet' })}
				<span onClick={() => history.push('/register')} className="pg-sign-in-screen__register-button">
					{intl.formatMessage({ id: 'page.body.landing.header.button3' })}
				</span>
			</span>
		</div>
	);

	const emailGroupClass = cr('cr-sign-in-form__group', {
		'cr-sign-in-form__group--focused': emailFocused,
	});
	const passwordGroupClass = cr('cr-sign-in-form__group', {
		'cr-sign-in-form__group--focused': passwordFocused,
	});
	const logo = image ? (
		<h1 className="cr-sign-in-form__title">
			<img className="cr-sign-in-form__image" src={image} alt="logo" />
		</h1>
	) : null;
	const disableButton = (): boolean => {
		if (isLoading || !email.match(EMAIL_REGEX) || !password) {
			return true;
		}
		if (props.captchaType === 'recaptcha' && !props.reCaptchaSuccess) {
			return true;
		}
		if (props.captchaType === 'geetest' && !props.geetestCaptchaSuccess) {
			return true;
		}

		return false;
	};
	return (
		<form>
			<div className="cr-sign-in-form" onKeyPress={handleEnterPress}>
				{!isMobileDevice && (
					<div className="cr-sign-in-form__options-group-sigin">
						<div
							className="cr-sign-in-form__option-sigin"
							style={{
								margin: '1rem 0',
								display: 'flex',
								flexDirection: 'column',
								alignItems: 'center',
								borderRadius: '10px',
							}}
						>
							<div
								className="cr-sign-in-form__option-inner __selected-sigin"
								style={{
									fontSize: '24px',
									lineHeight: '33px',
									color: '#FFFFFF',
									fontWeight: 'bold',
									padding: '1rem',
									marginTop: '1rem',
									marginLeft: 20,
								}}
							>
								{intl.formatMessage({ id: 'page.login.welcome' })}
							</div>
						</div>
					</div>
				)}
				<div className="cr-sign-in-form__form-content" style={{ padding: "0 1rem", marginTop: -20}}>
					{logo}
					<div className={emailGroupClass}>
						<div className='cr-sign-up-form__tag'>{emailPlaceholder}</div>
						<FormInput
							type="email"
							label={emailLabel || 'Email'}
							placeholder={""}
							defaultLabel="Email"
							handleChangeInput={handleChangeEmail}
							inputValue={email}
							handleFocusInput={() => handleFieldFocus('email')}
							classNameLabel="cr-sign-in-form__label"
							autoFocus={true}
						/>
						{emailError && <div className={'cr-sign-in-form__error'}>{emailError}</div>}
					</div>
					<div className={passwordGroupClass}>
						<div className='cr-sign-up-form__tag'>{passwordPlaceholder}</div>
						<FormInput
							type="password"
							label={passwordLabel || 'Password'}
							placeholder={""}
							defaultLabel="Password"
							handleChangeInput={handleChangePassword}
							inputValue={password}
							handleFocusInput={() => handleFieldFocus('password')}
							classNameLabel="cr-sign-in-form__label"
							autoFocus={false}
						/>
						{passwordError && <div className={'cr-sign-in-form__error'}>{passwordError}</div>}
					</div>
					<div
						className="cr-sign-in-form__group"
						style={{
							minHeight: '7rem',
						}}
					>
						{props.renderCaptcha}
					</div>
					{isMobileDevice && renderForgotButton}
					<div className="cr-sign-in-form__group d-flex justify-content-center" style={{ marginTop: 20 }}>
						<Button
							id="click-to-login"
							style={{
								background: 'var(--main-color)',
								borderRadius: '23.5px',
								width: '100%',
								height: '44px',
								fontSize: 16,
								fontWeight: 700,
							}}
							block={true}
							type="button"
							disabled={disableButton()}
							onClick={handleClick as any}
							size="lg"
						>
							{isLoading
								? intl.formatMessage({ id: 'page.login.loading' })
								: labelSignIn
								? labelSignIn
								: intl.formatMessage({ id: 'page.login.signIn' })}
						</Button>
					</div>
					{!isMobileDevice && renderForgotButton}
					{isMobileDevice && renderRegister}
				</div>
			</div>
		</form>
	);
});

export { Login };
