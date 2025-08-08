import { History } from 'history';
import * as React from 'react';
import { Button } from 'react-bootstrap';
import { injectIntl } from 'react-intl';
import { connect, MapDispatchToProps, MapStateToProps } from 'react-redux';
import { withRouter } from 'react-router-dom';
import { compose } from 'redux';
import copyIcon from '../../assets/icons/copyIcon.svg';

import { Image } from 'antd';
import { setDocumentTitle, copy } from 'helpers';
import { IntlProps } from 'index';
import {
	toggle2faFetch,
	generate2faQRFetch,
	alertPush,
	RootState,
	selectTwoFactorAuthQR,
	selectTwoFactorAuthBarcode,
	selectTwoFactorAuthSuccess,
	selectMobileDeviceState,
	selectUserInfo,
} from 'modules';
interface RouterProps {
	history: History;
}

interface ReduxProps {
	barcode: string;
	qrUrl: string;
	success?: boolean;
	isMobileDevice: boolean;
	otp: boolean;
}

interface DispatchProps {
	toggle2fa: typeof toggle2faFetch;
	generateQR: typeof generate2faQRFetch;
	fetchSuccess: typeof alertPush;
}
interface OwnProps {
	setShowModal2Fa: (show: boolean) => void;
}

type Props = RouterProps & ReduxProps & DispatchProps & IntlProps & OwnProps;

interface State {
	otpCode: string;
}

class ToggleTwoFactorAuthComponent extends React.Component<Props, State> {
	public state = {
		otpCode: '',
	};

	public componentDidMount() {
		setDocumentTitle('Two factor authentication');
		const enable2fa = this.get2faAction();
		if (enable2fa) {
			this.props.generateQR();
		}
	}

	public componentWillReceiveProps(next: Props) {
		if (!this.props.success && next.success) {
			this.props.setShowModal2Fa(false)
		}
	}

	public translate = (e: string) => {
		return this.props.intl.formatMessage({ id: e });
	};

	public doCopy = () => {
		copy('copyablefield2fa');
		this.props.fetchSuccess({ message: ['page.body.wallets.tabs.deposit.ccy.message.success'], type: 'success' });
	};

	public render() {
		const enable2fa = this.get2faAction();

		return <div className="mobile-profile-two-factor-auth-new">{this.renderToggle2fa(enable2fa)}</div>;
	}

	private renderToggle2fa = (enable2fa: boolean) => {
		const { barcode, qrUrl } = this.props;
		const { otpCode } = this.state;

		const secretRegex = /secret=(\w+)/;
		const secretMatch = qrUrl.match(secretRegex);
		const secret = secretMatch ? secretMatch[1] : null;
		const submitHandler = enable2fa ? this.handleEnable2fa : this.handleDisable2fa;

		return (
			<div className="container  mobile-profile-two-factor-auth-new__form p-0">
				<div className=" mobile-profile-two-factor-auth-new__body--barcode">
					{/* {!this.props.otp && this.renderTwoFactorAuthQR(barcode)} */}
					{this.renderTwoFactorAuthQR(barcode)}
				</div>

				<div className=" m-0 pt-5 mobile-profile-two-factor-auth-new__copyablefield">
					{!this.props.otp && secret && this.renderSecret(secret)}
					{/* {this.renderSecret('123213213')} */}
				</div>
				<div className='mobile-profile-two-factor-auth-new__2fa-guide '>
				<p>
					1. {this.translate('page.body.profile.header.account.content.twoFactorAuthentication.message.1')}
					<a
						target="_blank"
						rel="noopener noreferrer"
						href="https://itunes.apple.com/ru/app/google-authenticator/id388497605?mt=8"
					>
						AppStore{' '}
					</a>
					<span className="cr-item-text">
						{this.translate('page.body.profile.header.account.content.twoFactorAuthentication.message.or')}
					</span>
					<a
						target="_blank"
						rel="noopener noreferrer"
						href="https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2&hl"
					>
						Google play
					</a>
				</p>
				<p>2.{this.translate("page.profile.2fa.guide.description.title.2")}</p>
				<p>{this.translate("page.profile.2fa.guide.description.title.2.notice")}</p>
				</div>
				
				<div className=" m-0 mobile-profile-two-factor-auth-new__body">
					<div className="mobile-profile-two-factor-auth-new__body--text d-inline-block">
						<div className="  mobile-profile-two-factor-auth-new__body--text--group">
							<div className="mobile-profile-two-factor-auth-new">
								<div className="mobile-profile-two-factor-auth-new__box-input">
									<input
										onChange={e => this.handleOtpCodeChange(e.target.value)}
										onKeyPress={this.handleEnterPress}
										type="text"
										value={otpCode}
										placeholder="2FA Code"
									/>
								</div>
								<p>{this.translate('page.mobile.profileLinks.main.2fa.input.placeholder')}</p>
							</div>
						</div>
					</div>
				</div>
				<div className="p-3">
					<div className=" m-0">
						<Button
							style={{
								background: 'var(--main-color)',
								borderRadius: '15px',
								width: '340px',
								height:"48px"
							}}
							onClick={submitHandler}
							size="lg"
							variant="primary"
							type="button"
							block={true}
							disabled={!otpCode.match(`^[0-9]{6}$`)}
						>
							{this.translate('page.body.profile.header.account.content.twoFactorAuthentication.enable')}
						</Button>
					</div>
				</div>
			</div>
		);
	};

	private renderTwoFactorAuthQR = (barcode: string) => {
		const src = `data:image/png;base64,${barcode}`;

		return barcode.length > 0 && <img alt="" style={{  width: '120px' }} className="mobile-profile-two-factor-auth-new__qr" src={src} />;
	};
	// private renderTwoFactorAuthQR = (barcode: string) => {
	// 	const src = `data:image/png;base64,${barcode}`;

	// 	return (
	// 		<img
	// 			style={{ borderRadius: '10px', width: '200px' }}
	// 			alt=""
	// 			className="mobile-profile-two-factor-auth-new__qr"
	// 			src={
	// 				'https://media-cldnry.s-nbcnews.com/image/upload/t_fit-1500w,f_auto,q_auto:best/MSNBC/Components/Photo/_new/110322-qr-code-hmed-425p.jpg'
	// 			}
	// 		/>
	// 	);
	// };
	private renderSecret = (secret: string) => {
		const RenderCopySecret = () => {
			return (
				<div className="mobile-profile-two-factor-auth-new__copyablefield__container__box-copy">
					<div className="mobile-profile-two-factor-auth-new__copyablefield__container__box-copy__text">
						<input type="text" id="copyablefield2fa" value={secret} />
					</div>

					<div className="mobile-profile-two-factor-auth-new__copyablefield__container__box-copy__btn">
						<Image height={34} preview={false} src={copyIcon} />
					</div>
				</div>
			);
		};
		return (
			<div className="mobile-profile-two-factor-auth-new__copyablefield__container">
				<fieldset onClick={this.doCopy}>{secret && <RenderCopySecret />}</fieldset>
			</div>
		);
	};

	private handleOtpCodeChange = (value: string) => {
		this.setState({
			otpCode: value,
		});
	};

	private handleEnterPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
		const enable2fa = this.get2faAction();
		const submitHandler = enable2fa ? this.handleEnable2fa : this.handleDisable2fa;
		if (event.key === 'Enter') {
			event.preventDefault();
			submitHandler();
		}
	};

	private handleEnable2fa = () => {
		this.props.toggle2fa({
			code: this.state.otpCode,
			enable: true,
		});

	};

	private handleDisable2fa = () => {
		this.props.toggle2fa({
			code: this.state.otpCode,
			enable: false,
		});
	};

	private handleNavigateToProfile = () => {
		this.props.history.push('/profile');
	};

	private get2faAction = () => {
		const routingState = this.props.history.location.state as any;
		return routingState ? routingState.enable2fa : !this.props.otp;
	};
}

const mapStateToProps: MapStateToProps<ReduxProps, Props, RootState> = state => ({
	qrUrl: selectTwoFactorAuthQR(state),
	barcode: selectTwoFactorAuthBarcode(state),
	success: selectTwoFactorAuthSuccess(state),
	isMobileDevice: selectMobileDeviceState(state),
	otp: selectUserInfo(state).otp,
});

const mapDispatchToProps: MapDispatchToProps<DispatchProps, {}> = dispatch => ({
	generateQR: () => dispatch(generate2faQRFetch()),
	toggle2fa: ({ code, enable }) => dispatch(toggle2faFetch({ code, enable })),
	fetchSuccess: payload => dispatch(alertPush(payload)),
});

export const MobileEnableTwoFactor = compose(
	injectIntl,
	withRouter,
	connect(mapStateToProps, mapDispatchToProps),
)(ToggleTwoFactorAuthComponent) as React.ComponentClass<OwnProps>;
