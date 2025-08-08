import React, { memo, useCallback, useMemo, useState } from 'react';
import screenBackground from '../../../assets/images/securityScreenBackground.png';
import verifiedBackground from '../../../assets/images/verifiedBackground.svg';
import kycStatusIcon from '../../../assets/icons/kycStatusIcon.svg';
import twoFaIcon from '../../../assets/icons/2faIcon.svg';
import checkedOn from '../../../assets/icons/checkedOn.svg';
import checkedOff from '../../../assets/icons/checkedOff.svg';
import kyc from '../../../assets/icons/kyc.svg';
import kycDoneIcon from '../../../assets/icons/kycDoneIcon.svg';
import password from '../../../assets/icons/password.svg';
import ReferralIcons from 'assets/images/referral/ReferralIcons.svg';
import { KycStatus } from 'modules';
import { Image } from 'antd';
import { useTranslate } from 'hooks/useTranslate';
import { checkVerifyButtonDisabled, getKycButtonText, getKycStatusText } from 'helpers/kycHandleStatus';
import { Profile2FaModal } from 'screens/ProfileScreen/containers/Profile2FaModal';
import { useHistory } from 'react-router';
import { MobileChangePasswordModal } from 'mobile/components/MobileChangePasswordModal';
import KycConfirmModal from 'mobile/components/KycConfirmModal';

interface Props {
	kycStatus: KycStatus;
	isEnabled2fa: boolean;
}


const UserSecurity: React.FC<Props> = ({ kycStatus, isEnabled2fa }) => {
	const translate = useTranslate();
	const [show2Fa, setShow2Fa] = useState(false);
	const [showChangePassword, setShowChangePassword] = useState(false);
	const [showKycModal, setShowKycModal] = useState(false);
	const history = useHistory();
	const kycBackgroundStyle = {
		backgroundImage: `url(${ kycStatus.status === 'verify' ? verifiedBackground : screenBackground})`,
		backgroundSize: 'cover',
		backgroundPosition: 'center',
		backgroundRepeat: 'no-repeat',
	};
	
	const kycStatusText = useMemo(() => getKycStatusText(kycStatus.status as string), [kycStatus.status]);

	const kycButtonText = useMemo(
		() => getKycButtonText(kycStatus.status as string),
		[kycStatus.status],
	);

	const isKycButtonDisabled = useMemo(() => checkVerifyButtonDisabled(kycStatus.status as string), [kycStatus.status]);
	const handleClick2faButton = ()=> {
		setShow2Fa((prevStatus => !prevStatus));
	};

	const handleKycVerifyClick = ()=>{
		if(!isKycButtonDisabled){
			setShowKycModal(true)
		}
	};


	const TwoFAStatusComponent = useCallback(
		(status: boolean) => (
			<div className="pg-mobile-profile-screen_security__item___2fa-status">
				<div>
					<Image preview={false} width={28} src={status ? checkedOn : checkedOff} />
					<span>{status ? 'On' : 'Off'}</span>
				</div>
				<button onClick={handleClick2faButton}>
					{translate(status ? 'page.mobile.profileLinks.main.disable' : 'page.mobile.profileLinks.main.enable')}
				</button>
			</div>
		),
		[translate],
	);

	const renderKycStatus = useMemo(
		() => (
			<div
				style={kycBackgroundStyle}
				className="pg-mobile-profile-screen_security__item pg-mobile-profile-screen_security__item-kyc"
			>
				<Image width={25} preview={false}src={ kycStatus.status === "verify"? kycDoneIcon : kycStatusIcon} />
				<span>{kycStatusText}</span>
				{kycStatus.status ==='failed' && <span className='text-danger'>{kycStatus.reason}</span> }
			</div>
		),
		[kycStatusText],
	);

	const renderVerifyKyc = useMemo(
		() => (
			<div className="pg-mobile-profile-screen_security__item">
				<div className="pg-mobile-profile-screen_security__item___2fa-title">
					<Image preview={false} width={40} src={kyc} />
					<div>
						<span> {translate('page.profile.security.identify.title')}</span>
						<span>{translate('page.mobile.profileVerify.main.disable')}</span>
					</div>
				</div>
				<button onClick={handleKycVerifyClick} disabled={isKycButtonDisabled}>{kycButtonText}</button>
			</div>
		),
		[kycStatusText],
	);

	const renderTwoFa = useMemo(
		() => (
			<div className="pg-mobile-profile-screen_security__item">
				<div className="pg-mobile-profile-screen_security__item___2fa-title">
					<Image preview={false} width={40} src={twoFaIcon} />
					<span> {translate('page.mobile.profileLinks.main.2fa')} (2FA)</span>
				</div>
				{TwoFAStatusComponent(isEnabled2fa)}
			</div>
		),
		[isEnabled2fa, translate, TwoFAStatusComponent],
	);
	const renderPassword = useMemo(
		() => (
			<div className="pg-mobile-profile-screen_security__item">
				<div className="pg-mobile-profile-screen_security__item___2fa-title">
					<Image preview={false} width={40} src={password} />
					<div>
						<span>  {translate('page.body.profile.header.account.content.password')}</span>
						{/* <span>************</span> */}
					</div>
				</div>
				<button onClick={()=>setShowChangePassword(true)}>{translate('page.homepage.marketOverview.table.header.Change')}</button>
			</div>
		),
		[translate],
	);

	const renderReferral = useMemo(
		() => (
			<div className="pg-mobile-profile-screen_security__item">
				<div className="pg-mobile-profile-screen_security__item___2fa-title">
					<Image preview={false} width={20} src={ReferralIcons} className='m-2'/>
					<div>
						<span>{translate('page.header.navbar.referral')}</span>
						<span>{translate('page.body.profile.referral.description')}</span>
					</div>
				</div>
				<button onClick={() => history.push('/referral')}>
					{translate('page.body.profile.referral.join')}
				</button>
			</div>
		),
		[translate, history],
	);


	return (
		<div className="pg-mobile-profile-screen_security">
			{renderKycStatus}
			{renderTwoFa}
			{renderPassword}
			{renderVerifyKyc}
			{renderReferral}
			{<Profile2FaModal  showModal2Fa={show2Fa} setShowModal2Fa={setShow2Fa} otp={isEnabled2fa}  />}
			{<MobileChangePasswordModal showChange={showChangePassword} setShowChange={setShowChangePassword}/>}
			{<KycConfirmModal show={showKycModal} setShow={setShowKycModal}/>}
		</div>
	);
};

export default memo(UserSecurity);
