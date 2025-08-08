import React from 'react';
import { useTranslate } from 'hooks/useTranslate';
import fingerPrint from '../assets/fingerPrint.svg';
import personalIcon from '../assets/personalIcon.svg';
import proofAddress from '../assets/proofAddress.svg';
import { KycStatus } from 'modules';
import { useHistory } from 'react-router';
interface Props {
	kycStatus: KycStatus;
}
const ProfileKyc = ({ kycStatus }: Props) => {
	const translate = useTranslate();
	const navigate = useHistory();
	const handleVerify = () => {
		if (kycStatus.status === 'unsent' || kycStatus.status === 'failed') {
			navigate.push('/profile/kyc?action=kyc');
		}
	};

	const renderKycStatusTitle = () => {
		switch (kycStatus.status) {
			case 'verify':
				return (
					<p className="text-success text-center font-weight-bold">
						{translate('kyc.screen.current.feature.title.verified')}
					</p>
				);
			case 'unsent':
			case 'unavailable':
				return (
					<>
						<p className=" font-weight-bold">{translate('kyc.screen.current.feature.title.unverified')}</p>
						<span>{translate('kyc.screen.current.feature.desc')}</span>
					</>
				);

			case 'process':
				return (
					<>
						<p className=" font-weight-bold">{translate('kyc.screen.current.feature.title.reviewing')}</p>
						<span>{translate('kyc.screen.current.feature.desc')}</span>
					</>
				);
			case 'blocked':
				return (
					<div>
						<p className="text-center font-weight-bold">{translate('kyc.screen.current.feature.title.contact')}</p>
						<span className="text-danger  font-weight-bold">{kycStatus.reason}</span>
					</div>
				);
			case 'failed':
				return <p className="text-danger  font-weight-bold">{kycStatus.reason}</p>;
			default:
				return null;
		}
	};
	const getVerifyButtonText = () => {
		switch (kycStatus.status) {
			case 'unsent':
				return translate('page.kyc.btn.verify');
			case 'failed':
				return translate('page.kyc.btn.reverify');
			case 'process':
				return translate('kyc.screen.verify.btn.process');
			case 'verify':
				return translate('page.kyc.btn.verified');
			case 'blocked':
				return translate('page.kyc.btn.blocked');
			default:
				return translate('page.kyc.btn.unavailable');
		}
	};

	const getVerifyButtonClassName = () => {
		switch (kycStatus.status) {
			case 'unsent':
			case 'failed':
				return 'td-pg-profile__content___kyc__btn__action';
			case 'verify':
				return 'td-pg-profile__content___kyc__btn__success';
			default:
				return 'td-pg-profile__content___kyc__btn__disable';
		}
	};
	const renderStatus = () => {
		return (
			<>
				<div className="td-pg-profile__content___kyc____status____left">
					<img src={fingerPrint} alt="Finger Print" />
					<div className="td-pg-profile__content___kyc____status____left____text">{renderKycStatusTitle()}</div>
				</div>
				<div className="td-pg-profile__content___kyc____status____right">
					<button onClick={handleVerify} className={getVerifyButtonClassName()}>
						{getVerifyButtonText()}
					</button>
				</div>
			</>
		);
	};
	const renderVerification = () => {
		return (
			<>
				<div className="td-pg-profile__content___kyc____verification____information">
					<h2 className="td-pg-profile__content___kyc____verification____information____title">
						{translate('page.confirm.title.verification')}
					</h2>
					<div className="td-pg-profile__content___kyc____verification____information____list">
						<img src={personalIcon} alt="personal" />
						<div>
							<span>{translate('kyc.screen.verify.title.1')}</span>
							<span>{translate('kyc.screen.verify.title.2')}</span>
							<span>{translate('kyc.screen.verify.title.3')}</span>
						</div>
					</div>
					<div className="td-pg-profile__content___kyc____status____right">
						<button onClick={handleVerify} className={getVerifyButtonClassName()}>
							{getVerifyButtonText()}
						</button>
					</div>
				</div>
				<div className="td-pg-profile__content___kyc____verification____limits">
					<h2 className="td-pg-profile__content___kyc____verification____limits____title">
						{translate('page.confirm.title.accountLimit')}
					</h2>
					<div className="td-pg-profile__content___kyc____verification____limits____list">
						<div className="td-pg-profile__content___kyc____verification____limits____list____item">
							<span>{translate('kyc.screen.verify.feture.title.1')}</span>
							<p>{translate('kyc.screen.verify.feture.content.1')}</p>
						</div>
						<div className="td-pg-profile__content___kyc____verification____limits____list____item">
							<span>{translate('kyc.screen.verify.feture.title.5')}</span>
							<p>{translate('kyc.screen.verify.feture.content.1')}</p>
						</div>
						<div className="td-pg-profile__content___kyc____verification____limits____list____item">
							<span>{translate('kyc.screen.verify.feture.title.2')}</span>
							<p>{translate('kyc.screen.verify.feture.content.3')}</p>
						</div>
						<div className="td-pg-profile__content___kyc____verification____limits____list____item">
							<span>{translate('kyc.screen.verify.feture.title.3')}</span>
							<p>{translate('kyc.screen.verify.feture.content.4')}</p>
						</div>
					</div>
				</div>
			</>
		);
	};
	const renderVerificationPlus = () => {
		return (
			<>
				<div className="td-pg-profile__content___kyc____verification____information">
					<h2 className="td-pg-profile__content___kyc____verification____information____title">
						{translate('page.confirm.title.verificationPlus')}
					</h2>
					<div className="td-pg-profile__content___kyc____verification____information____list">
						<img src={proofAddress} alt="personal" />
						<div>
							<span>{translate('kyc.screen.verifyplus.title.1')}</span>
							<span>{translate('kyc.screen.verifyplus.title.2')}</span>
						</div>
					</div>
					<div className="td-pg-profile__content___kyc____status____right">
						<button className="td-pg-profile__content___kyc__btn__disable    ">
							{translate('kyc.screen.verifyplus.btn.unavailable')}
						</button>
					</div>
				</div>
				<div className="td-pg-profile__content___kyc____verification____limits">
					<h2 className="td-pg-profile__content___kyc____verification____limits____title">
						{translate('page.confirm.title.accountLimit')}
					</h2>
					<div className="td-pg-profile__content___kyc____verification____limits____list">
						<div className="td-pg-profile__content___kyc____verification____limits____list____item">
							<span>{translate('kyc.screen.verify.feture.title.1')}</span>
							<p>{translate('kyc.screen.verify.feture.content.1')}</p>
						</div>
						<div className="td-pg-profile__content___kyc____verification____limits____list____item">
							<span>{translate('kyc.screen.verify.feture.title.5')}</span>
							<p>{translate('kyc.screen.verify.feture.content.1')}</p>
						</div>
						<div className="td-pg-profile__content___kyc____verification____limits____list____item">
							<span>{translate('kyc.screen.verify.feture.title.2')}</span>
							<p>{translate('kyc.screen.verify.feture.content.3')}</p>
						</div>
						<div className="td-pg-profile__content___kyc____verification____limits____list____item">
							<span>{translate('kyc.screen.verify.feture.title.3')}</span>
							<p>{translate('kyc.screen.verify.feture.content.4')}</p>
						</div>
					</div>
				</div>
			</>
		);
	};
	return (
		<div className="td-pg-profile__content___kyc">
			<div className="td-pg-profile__content___kyc____status">{renderStatus()}</div>
			<div className="td-pg-profile__content___kyc____verification">{renderVerification()}</div>
			<div className="td-pg-profile__content___kyc____verification">{renderVerificationPlus()}</div>
		</div>
	);
};
export default ProfileKyc;
