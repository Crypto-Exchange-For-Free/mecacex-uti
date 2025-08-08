import React from 'react';
import kycImage from '../../assets/images/kycImage.svg';
import kycIdIcon from '../../assets/icons/kycIdIcon.svg';
import kycUserIcon from '../../assets/icons/kycUserIcon.svg';
import { NewModal } from 'components';
import { Image } from 'antd';
import { useHistory } from 'react-router';
import { useTranslate } from 'hooks/useTranslate';
interface Props {
	show: boolean;
	setShow: (status: boolean) => void;
}
const KycConfirmModal = ({ show, setShow }: Props) => {
	const history = useHistory();
	const translate = useTranslate();
	const renderModalBody = () => {
		return (
			<div className="mobile-kyc-confirm-modal">
				<img height={250} src={kycImage} alt="kyc" />
				<div className="mobile-kyc-confirm-modal_welcome-text">
					<h4>{translate('page.mobile.kyc.modal.continue')}</h4>
					<p>{translate('page.mobile.kyc.modal.description')}</p>
				</div>
				<div className="mobile-kyc-confirm-modal_requirement">
					<div className="mobile-kyc-confirm-modal_requirement__item">
						<img width={42} height={42} src={kycIdIcon} alt="id" />
						<p>{translate('page.mobile.kyc.modal.identification')}</p>
					</div>
					<div className="mobile-kyc-confirm-modal_requirement__item">
						<img width={42} height={42} src={kycUserIcon} alt="image" />
						<p>{translate('page.mobile.kyc.modal.selfie')}</p>
					</div>
				</div>
				<button onClick={() => history.push('/profile/kyc/verify')}>
					{' '}
					{translate('page.mobile.kyc.modal.continue.btn')}{' '}
				</button>
			</div>
		);
	};
	return <NewModal show={show} titleModal="" bodyModal={renderModalBody()} onHide={() => setShow(false)} />;
};
export default KycConfirmModal;
