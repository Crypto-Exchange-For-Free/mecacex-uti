import cr from 'classnames';
import * as React from 'react';
import { Button } from 'react-bootstrap';
import { CloseIcon } from '../../assets/images/CloseIcon';
import TwoFactorIcon from './TwoFactorIcon.svg'
import {OTPInput} from "../OTPInput"
import { Image } from 'antd';

export interface TwoFactorAuthProps {
	errorMessage?: string;
	isLoading?: boolean;
	onSubmit: () => void;
	title: string;
	buttonLabel: string;
	message: string;
	otpCode: string;
	codeFocused: boolean;
	handleOtpCodeChange: (otp: string) => void;
	handleClose2fa: () => void;
}

class TwoFactorAuthComponent extends React.Component<TwoFactorAuthProps> {
	public render() {
		const { errorMessage, isLoading, title, buttonLabel, message, otpCode, codeFocused } = this.props;
		const emailGroupClass = cr('cr-email-form__group', {
			'cr-email-form__group--focused': codeFocused,
		});

		return (
			<div className="pg-2fa___form">
				<form>
				
					<div className="two-factor-form">
					<div  className='close-icon' onClick={this.handleCancel}>
										<CloseIcon className="close-icon" />
									</div>
						<div className='border-custom'></div>
								<Image width={200} src={TwoFactorIcon} preview={false}/>
							<div className="two-factor-form_text">
								<h4>{title}</h4>
								<p>{message}</p>
							</div>
							<div className={emailGroupClass}>
								<OTPInput handleChangeInput={this.props.handleOtpCodeChange} onKeyPress={this.handleEnterPress} />
								{errorMessage && <div className="cr-email-form__error">{errorMessage}</div>}
							</div>
								<Button
									style={{
										background: 'var(--main-color)',
										borderRadius: '23.5px',
										width:"200px"
									}}
									disabled={isLoading || !otpCode.match(`^[0-9]{6}$`)}
									onClick={this.handleSubmit}
									size="lg"
									variant="primary"
								>
									{isLoading ? 'Loading...' : buttonLabel ? buttonLabel : 'Log In'}
								</Button>
		
					
					</div>
				</form>
			</div>
		);
	}

	private handleCancel = () => {
		this.props.handleClose2fa();
	};

	private handleSubmit = () => {
		this.props.onSubmit();
	};

	private handleEnterPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
		const { isLoading, otpCode } = this.props;

		if (event.key === 'Enter') {
			event.preventDefault();

			if (!isLoading && otpCode.match(`^[0-9]{6}$`)) {
				this.handleSubmit();
			}
		}
	};
}

export const TwoFactorAuth = TwoFactorAuthComponent;
