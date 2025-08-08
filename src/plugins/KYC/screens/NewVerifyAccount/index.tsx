import React from 'react';
import newVerify from '../NewVerifyAccount/assets/newVerify.svg';
import { NewPersonalVerify } from 'plugins/KYC/containers/NewPersonalVerify';
import { useSelector } from 'react-redux';
import { selectKycStatus } from 'modules';
import { useHistory } from 'react-router';
const NewVerifyAccount = () => {
	const kycStatus = useSelector(selectKycStatus);
	const history = useHistory();
	if (kycStatus && kycStatus.status !== 'unsent' && kycStatus.status !== 'failed') {
		history.push('/profile');
	}
	const backToAccount = () => {
		history.push('/profile?action=kyc');
	};
	return (
		<div className="new-verify-account">
			<div className="new-verify-account_image">
				<img width={'100%'} src={newVerify} alt="verify" height={900} />
			</div>

			<div className="new-verify-account_content">
				<div className="d-flex align-items-center  new-verify-account_breadcrumb">
					<span onClick={backToAccount}>Account</span>
					<span className="mx-2">|</span> {/* Adds a vertical bar with spacing */}
					<span className="text-white">KYC</span>
				</div>

				<div className="new-verify-account_form">
					<NewPersonalVerify />
				</div>
			</div>
		</div>
	);
};
export default NewVerifyAccount;
