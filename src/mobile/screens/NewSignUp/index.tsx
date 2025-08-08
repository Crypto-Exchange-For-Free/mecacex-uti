import { Button, Checkbox, Form, FormInstance, Image, Input } from 'antd';
import { Link } from 'components/Link';
import { isEmail, isValidPassword, setDocumentTitle } from 'helpers';
import { History } from 'history';
import { IntlProps } from 'index';
import { Configs, LanguageState, RootState, entropyPasswordFetch, selectConfigs, selectCurrentLanguage, signUp } from 'modules';
import React from 'react';
import isEqual from 'react-fast-compare';
import ReCAPTCHA, { ReCAPTCHAProps } from 'react-google-recaptcha';
import { injectIntl } from 'react-intl';
import { MapDispatchToPropsFunction, MapStateToProps, connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import { logoTextImage } from 'assets';
import { isValidDomainEmail } from 'helpers/isValidDomainEmail';
import { compose } from 'redux';
import { GeetestCaptcha } from './../../../containers/GeetestCaptcha/index';
import {
    selectCurrentPasswordEntropy,
    selectSignUpError,
    selectSignUpRequireVerification,
} from './../../../modules/user/auth/selectors';
import closeIcon from './assets/CloseIcon.svg';
import screenBackground from './assets/screenBackground.png';
const RenderCapchaComponent: React.FC<{
	renderCapcha: JSX.Element | null;
}> = ({ renderCapcha }) => {
	return <>{renderCapcha}</>;
};
const registerScreenBackground = {
	backgroundImage: `url(${screenBackground})`,
	backgroundSize: 'cover',
	backgroundPosition: 'center',
	backgroundRepeat: 'no-repeat',
};
const RenderCapcha = React.memo(RenderCapchaComponent, isEqual);
interface ReduxProps {
	configs: Configs;
	requireVerification?: boolean;
	loading?: boolean;
	currentPasswordEntropy: number;
}

interface DispatchProps {
	signUp: typeof signUp;
	fetchCurrentPasswordEntropy: typeof entropyPasswordFetch;
}

interface RouterProps {
	location: {
		search: string;
	};
	history: History;
}

interface OwnProps {
	signUpError: boolean;
	i18n: LanguageState['lang'];
}

type Props = ReduxProps & DispatchProps & RouterProps & IntlProps & OwnProps;
interface FormRegisterState {
	email: string | null;
	pass: string | null;
	confirm: string | null;
	isCheckTerms: boolean;
	statusCapcha: boolean;
	refId: string | null;
	shouldGeetestReset: boolean;
}

//TODO: Bad code form controller
class FormRegister extends React.Component<Props, FormRegisterState> {
	public readonly state: FormRegisterState = {
		email: null,
		pass: null,
		confirm: null,
		isCheckTerms: false,
		statusCapcha: false,
		refId: null,
		shouldGeetestReset: false,
	};

	public constructor(props) {
		super(props);
		this.reCaptchaRef = React.createRef();
		this.geetestCaptchaRef = React.createRef();
		this.formRef = React.createRef();
	}

	private formRef: React.RefObject<FormInstance<any>>;
	private reCaptchaRef: React.RefObject<ReCAPTCHA>;
	private geetestCaptchaRef: React.RefObject<ReCAPTCHA>;

	public componentDidMount() {
		setDocumentTitle(this.props.intl.formatMessage({ id: 'page.header.signUp' }));
		const localReferralCode = localStorage.getItem('referralCode');
		const refId = this.extractRefIDs(this.props.location.search);
		const referralCode = refId || localReferralCode || '';
		this.formRef.current &&
			this.formRef.current.setFieldsValue({
				referral_code: referralCode,
			});
		this.setState({
			refId: referralCode,
		});
		if (refId && refId !== localReferralCode) {
			localStorage.setItem('referralCode', referralCode);
		}
	}

	public componentWillReceiveProps(nextProps: Props) {
		const { email } = this.state;

		if (nextProps.requireVerification) {
			nextProps.history.push('/email-verification', { email: email });
		}

		if (nextProps.signUpError) {
			if (this.reCaptchaRef.current) {
				this.reCaptchaRef.current.reset();
			}

			if (this.geetestCaptchaRef.current) {
				this.setState({ shouldGeetestReset: true });
			}
		}
	}

	public render() {
		const { history, configs, intl } = this.props;
		const { email, pass, confirm, isCheckTerms, refId, statusCapcha, shouldGeetestReset } = this.state;
		const canSubmit = () => {
			const checkCaptcha = () => {
				switch (configs.captcha_type) {
					case 'recaptcha':
						return statusCapcha;
					case 'geetest':
						return !shouldGeetestReset;
					default:
						return true;
				}
			};

			return (
				email !== null &&
				isValidDomainEmail(email) &&
				isEmail(email) &&
				pass !== null &&
				isValidPassword(pass) &&
				pass === confirm &&
				isCheckTerms &&
				checkCaptcha()
			);
		};

		return (
			<div className="td-mobile-screen-register" style={registerScreenBackground}>
				<div className="td-mobile-screen-register__header">
					<Image width={24} onClick={() => history.push("/")} preview={false} src={closeIcon} alt="back" />
					<Link to="/login">Sign In</Link>
				</div>
				<div className="td-mobile-screen-register__welcome">
					<p>Welcome back</p> <Image src={logoTextImage} preview={false} />
				</div>
				<div className="td-mobile-screen-register__body">
					<Form
						ref={this.formRef}
						className="td-mobile-screen-register__body__form w-100"
						layout="vertical"
						onFinish={this.onSubmit}
					>
						<Form.Item
							className="td-mobile-screen-register__body__form__label"
							label={intl.formatMessage({ id: 'page.mobile.home.signUp.email' })}
							name="email"
							hasFeedback
							help={email !== null && !isEmail(email) ? 'Email invalid!' : undefined}
							validateStatus={
								email === null ? '' : isEmail(email) && isValidDomainEmail(email) ? 'success' : 'error'
							}
							rules={[
								{
									validator: (_, value) => {
									  if (value && !isValidDomainEmail(value)) {
										return Promise.reject(intl.formatMessage({ id: 'page.header.signIn.notSupportEmail.error' }));
									  }
									  return Promise.resolve();
									},
								  },
							]}
						>
							<Input
								className="td-mobile-screen-register__body__form__label__input"
								value={email || ''}
								placeholder={intl.formatMessage({ id: 'page.mobile.home.signUp.emailInput' })}
								onChange={e =>
									this.setState({
										email: e.target.value.toLowerCase(),
									})
								}
							/>
						</Form.Item>

						<Form.Item
							className="td-mobile-screen-register__body__form__label"
							label={intl.formatMessage({ id: 'page.mobile.home.signUp.password' })}
							name="password"
							hasFeedback
							help={
								pass !== null && !isValidPassword(pass)
									? 'Pass must have at least 1 digit, 1 upper and 1 lower.'
									: undefined
							}
							validateStatus={pass === null ? '' : isValidPassword(pass) ? 'success' : 'error'}
						>
							<Input.Password
								className="td-mobile-screen-register__body__form__label__input"
								value={pass || ''}
								placeholder={intl.formatMessage({ id: 'page.mobile.home.signUp.passwordInput' })}
								onChange={e =>
									this.setState({
										pass: e.target.value,
									})
								}
							/>
						</Form.Item>

						<Form.Item
							className="td-mobile-screen-register__body__form__label"
							label={intl.formatMessage({ id: 'page.mobile.home.signUp.comfirm' })}
							name="confirm"
							hasFeedback
							help={confirm !== null && confirm !== pass ? 'Confirm password does not same' : undefined}
							validateStatus={confirm === null ? '' : confirm !== pass ? 'error' : 'success'}
						>
							<Input.Password
								className="td-mobile-screen-register__body__form__label__input"
								value={confirm || ''}
								placeholder={intl.formatMessage({ id: 'page.mobile.home.signUp.comfirmInput' })}
								onChange={e =>
									this.setState({
										confirm: e.target.value,
									})
								}
							/>
						</Form.Item>

						<Form.Item
							className="td-mobile-screen-register__body__form__label"
							label={intl.formatMessage({ id: 'page.mobile.home.signUp.referral' })}
							name="referral_code"
						>
							<Input
								className="td-mobile-screen-register__body__form__label__input"
								value={refId || ''}
								placeholder={intl.formatMessage({ id: 'page.mobile.home.signUp.referralInput' })}
								onChange={e =>
									this.setState({
										refId: e.target.value,
									})
								}
							/>
						</Form.Item>

						<Form.Item name="remember" valuePropName="checked">
							<Checkbox
								className="td-mobile-screen-register__body__form__checkbox"
								value={isCheckTerms}
								onChange={e =>
									this.setState({
										isCheckTerms: e.target.checked,
									})
								}
							>
								{intl.formatMessage({ id: 'page.mobile.home.signUp.agree' })}
							</Checkbox>
						</Form.Item>

						<div
							style={{
								minHeight: '7rem',
							}}
							className="td-mobile-screen-register__body__form__recaptcha"
						>
							<RenderCapcha renderCapcha={this.renderRecapcha()} /> 
						</div>

						<Form.Item className="td-mobile-screen-register__body__form__submit">
							<Button
								className="td-mobile-screen-register__body__form__submit__btn"
								htmlType="submit"
								type="primary"
								disabled={!canSubmit()}
							>
								{intl.formatMessage({ id: 'page.mobile.home.signUp.signUp' })}
							</Button>
						</Form.Item>
					</Form>
				</div>
			</div>
		);
	}

	private handleReCaptchaSuccess: ReCAPTCHAProps['onChange'] = () => {
		this.setState({
			statusCapcha: true,
		});
	};

	private handleGeetestCaptchaSuccess = () => {
		this.setState({
			shouldGeetestReset: false,
		});
	};

	private renderRecapcha = () => {
		const { configs } = this.props;
		const { shouldGeetestReset } = this.state;

		switch (configs.captcha_type) {
			case 'recaptcha':
				if (configs.captcha_id) {
					return (
						<ReCAPTCHA
							theme="dark"
							ref={this.reCaptchaRef}
							sitekey={String(configs.captcha_id)}
							onChange={this.handleReCaptchaSuccess}
						/>
					);
				}
				return null;
			case 'geetest':
				return (
					<GeetestCaptcha
						ref={() => this.geetestCaptchaRef}
						shouldCaptchaReset={shouldGeetestReset}
						onSuccess={this.handleGeetestCaptchaSuccess}
					/>
				);
			default:
				return null;
		}
	};

	private onSubmit = (value: any) => {
		const { refId, email, pass } = this.state;
		const { i18n } = this.props;
		if (refId) {
			this.props.signUp({
				email: email || '',
				password: pass || '',
				data: JSON.stringify({
					language: i18n,
				}),
				refid: refId,
			});
		} else {
			this.props.signUp({
				email: email || '',
				password: pass || '',
				data: JSON.stringify({
					language: i18n,
				}),
			});
		}

		if (this.reCaptchaRef.current) {
			this.reCaptchaRef.current.reset();
		}
		if (this.geetestCaptchaRef.current) {
			this.setState({
				shouldGeetestReset: true,
			});
		}
		this.setState({
			statusCapcha: false,
		});
	};

	private extractRefIDs = (url: string) => new URLSearchParams(url).get('refid');
}

const mapStateToProps: MapStateToProps<ReduxProps, {}, RootState> = state => ({
	configs: selectConfigs(state),
	i18n: selectCurrentLanguage(state),
	requireVerification: selectSignUpRequireVerification(state),
	signUpError: selectSignUpError(state),
	currentPasswordEntropy: selectCurrentPasswordEntropy(state),
});

const mapDispatchToProps: MapDispatchToPropsFunction<DispatchProps, {}> = dispatch => ({
	signUp: credentials => dispatch(signUp(credentials)),
	fetchCurrentPasswordEntropy: payload => dispatch(entropyPasswordFetch(payload)),
});

export const NewSignUpMobileScreen = compose(
	injectIntl,
	withRouter,
	connect(mapStateToProps, mapDispatchToProps),
)(FormRegister) as React.ComponentClass;
