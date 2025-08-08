import { Button, Form, Image, Input } from 'antd';
import { ERROR_EMPTY_PASSWORD, ERROR_INVALID_EMAIL, isEmail, setDocumentTitle } from 'helpers';
import closeIcon from './assets/CloseIcon.svg';
import { TwoFactorModal } from 'mobile/components';
import {
	GeetestCaptchaResponse,
	selectConfigs,
	selectSignInRequire2FA,
	selectSignUpRequireVerification,
	selectUserLoggedIn,
	signIn,
	signInError,
	signInRequire2FA,
	signUpRequireVerification,
} from 'modules';
import React, { FC, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import Link from 'components/LinkCustom';
import ReCAPTCHA, { ReCAPTCHAProps } from 'react-google-recaptcha';
import { GeetestCaptcha } from 'containers';
import screenBackground from './assets/screenBackground.png';
import { logoTextImage } from 'assets';
const LoginScreenBackground = {
	backgroundImage: `url(${screenBackground})`,
	backgroundSize: 'cover',
	backgroundPosition: 'center',
	backgroundRepeat: 'no-repeat',
}
export const NewSignInMobileScreen: FC = () => {
	const intl = useIntl();
	const history = useHistory();
	const dispatch = useDispatch();

	const isLoggedIn = useSelector(selectUserLoggedIn);
	const requireEmailVerification = useSelector(selectSignUpRequireVerification);
	const require2FA = useSelector(selectSignInRequire2FA);
	const configs = useSelector(selectConfigs);
	// init state
	const [email, setEmail] = useState<string>('');
	const [emailError, setEmailError] = useState<string>('');
	const setEmailFocused = useState(false)[1];
	const [password, setPassword] = useState<string>('');
	const [passwordError, setPasswordError] = useState<string>('');
	const [captcha, setCaptcha] = React.useState({
		shouldGeetestReset: false,
		// captcha_response:'',
		reCaptchaSuccess: false,
		geetestCaptchaSuccess: false,
	});

	const reCaptchaRef = React.useRef<any>(null);
	const geetestCaptchaRef = React.useRef<any>(null);
	const setPasswordFocused = useState(false)[1];

	const handleReCaptchaSuccess: ReCAPTCHAProps['onChange'] = value => {
		setCaptcha(prevCaptcha => ({
			...prevCaptcha,
			captcha_response: value || '',
			reCaptchaSuccess: true,
		}));
	};

	const handleGeetestCaptchaSuccess = (value: GeetestCaptchaResponse | undefined) => {
		setCaptcha(prevCaptcha => ({
			...prevCaptcha,
			geetestCaptchaSuccess: true,
			// captcha_response: value
			shouldGeetestReset: false,
		}));
	};
	React.useEffect(() => {
		setDocumentTitle(intl.formatMessage({ id: 'page.header.signIn' }));
		dispatch(signInError({ code: 0, message: [''] }));
		dispatch(signUpRequireVerification({ requireVerification: false }));
	}, []);

	const renderCaptcha = () => {
		const { shouldGeetestReset } = captcha;

		switch (configs.captcha_type) {
			case 'recaptcha':
				if (configs.captcha_id) {
					return (
						<div className="cr-sign-up-form__recaptcha">
							<ReCAPTCHA ref={reCaptchaRef} sitekey={configs.captcha_id} onChange={handleReCaptchaSuccess} />
						</div>
					);
				}
				return null;
			case 'geetest':
				return (
					<GeetestCaptcha
						ref={geetestCaptchaRef}
						shouldCaptchaReset={shouldGeetestReset}
						onSuccess={handleGeetestCaptchaSuccess}
					/>
				);
			default:
				return null;
		}
	};
	React.useEffect(() => {
		if (isLoggedIn) {
			history.push('/wallets');
		}
	}, [isLoggedIn]);

	React.useEffect(() => {
		if (requireEmailVerification) {
			history.push('/email-verification', { email });
		}
	}, [requireEmailVerification]);

	const canSubmit = (): boolean => {
		const { captcha_type } = configs;
		const { reCaptchaSuccess, geetestCaptchaSuccess } = captcha;
		if (captcha_type === 'recaptcha' && !reCaptchaSuccess) {
			return false;
		}
		if (captcha_type === 'geetest' && !geetestCaptchaSuccess) {
			return false;
		}
		return Boolean(email && password && isEmail(email));
	};
	const onSubmit = (e: any) => {
		canSubmit() &&
			dispatch(
				signIn({
					email,
					password,
				}),
			);
	};

	const handle2FASignIn = (code2Fa: string, shouldFetch: boolean) => {
		if (shouldFetch) {
			dispatch(
				signIn({
					email,
					password,
					otp_code: code2Fa,
				}),
			);
		} else {
			dispatch(signInRequire2FA({ require2fa: false }));
		}
	};

	const handleStatusPassword = (): '' | 'success' | 'error' => {
		if (password && !passwordError) {
			return 'success';
		} else if (passwordError) {
			return 'error';
		}

		return '';
	};

	const handleChangePassword: React.ChangeEventHandler<HTMLInputElement> = e => {
		setPassword(e.target.value);
		!e.target.value ? setPasswordError(intl.formatMessage({ id: ERROR_EMPTY_PASSWORD })) : setPasswordError('');
	};

	const handlePasswordFocus = () => {
		setPasswordFocused(prev => {
			if (prev && !password) {
				setPasswordError(intl.formatMessage({ id: ERROR_EMPTY_PASSWORD }));
			}

			return !prev;
		});
	};

	const handleChangeEmail: React.ChangeEventHandler<HTMLInputElement> = e => {
		const value = e.target.value.toLowerCase();
		setEmail(value);
		!isEmail(value) ? setEmailError(intl.formatMessage({ id: ERROR_INVALID_EMAIL })) : setEmailError('');
	};

	const handleEmailFocus = () => {
		setEmailFocused(prev => {
			prev && !email && setEmailError(intl.formatMessage({ id: ERROR_INVALID_EMAIL }));

			return !prev;
		});
	};

	const handleStatusEmail = (): '' | 'success' | 'error' => {
		if (email && !emailError) {
			return 'success';
		} else if (emailError) {
			return 'error';
		}

		return '';
	};

	const renderForm = () => {
		return (
			<Form className="td-mobile-screen-login__body__form w-100" layout="vertical" onFinish={onSubmit}>
				<Form.Item
					className="td-mobile-screen-login__body__form__label"
					label={intl.formatMessage({ id: 'page.mobile.home.signIn.email' })}
					name="email"
					hasFeedback
					help={emailError === '' ? undefined : emailError}
					validateStatus={handleStatusEmail()}
				>
					<Input
						className="td-mobile-screen-login__body__form__label__input"
						value={email}
						placeholder={intl.formatMessage({ id: 'page.mobile.home.signIn.emailInput' })}
						onChange={handleChangeEmail}
						onClick={handleEmailFocus}
						onBlur={handleEmailFocus}
					/>
				</Form.Item>

				<Form.Item
					className="td-mobile-screen-login__body__form__label mb-4"
					label={intl.formatMessage({ id: 'page.mobile.home.signIn.password' })}
					name="password"
					hasFeedback
					help={passwordError === '' ? undefined : passwordError}
					validateStatus={handleStatusPassword()}
				>
					<Input.Password
						className="td-mobile-screen-login__body__form__label__input"
						value={password}
						placeholder={intl.formatMessage({ id: 'page.mobile.home.signIn.passwordInput' })}
						onChange={handleChangePassword}
						onClick={handlePasswordFocus}
						onBlur={handlePasswordFocus}
					/>
				</Form.Item>
				<Form.Item
					style={{
						minHeight: '7rem',
					}}
					className="w-100 d-flex justify-content-center"
				>
					{renderCaptcha() || 'captcha'}
				</Form.Item>
				<Form.Item className="td-mobile-screen-login__body__form__submit">
					<Button
						className="td-mobile-screen-login__body__form__submit__btn"
						htmlType="submit"
						type="primary"
						disabled={!canSubmit()}
					>
						{intl.formatMessage({ id: 'page.mobile.home.signIn.signIn' })}
					</Button>
				</Form.Item>

				<div className="td-mobile-screen-login__body__form__links">
					<Link to="/forgot_password">{intl.formatMessage({ id: 'page.mobile.home.signIn.forgotPassword' })}</Link>
				</div>
			</Form>
		);
	};

	return (
		<div>
			<div
				className="td-mobile-screen-login"
				style={LoginScreenBackground}
			>
				<div className="td-mobile-screen-login__header">
				<Image width={24} onClick={() => history.push("/")} preview={false} src={closeIcon} alt="back" />
					<Link to="/register">Sign Up</Link>
				</div>
				<div className="td-mobile-screen-login__welcome">
					<p>Welcome back</p> <Image src={logoTextImage} preview={false} />
				</div>
				<div className="td-mobile-screen-login__body">
					<TwoFactorModal
						showModal={Boolean(require2FA)}
						buttonLabel={intl.formatMessage({ id: 'page.header.signIn' })}
						handleToggle2FA={handle2FASignIn}
					/>
					{renderForm()}
				</div>
				{/* <div className="td-mobile-screen-login__footer">
					{intl.formatMessage({ id: 'page.mobile.home.signIn.footer' })}
				</div> */}
			</div>
		</div>
	);
};
