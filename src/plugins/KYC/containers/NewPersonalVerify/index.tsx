import React from 'react';
import { useIntl } from 'react-intl';

import {
	IdentifyInformation,
	AddressInformation,
	IdentifyVerification,
	IdentifyGovernment,
	IdentifyGovernmentPhoto,
	VerificationConfirm,
} from '../../components';
import { nationalities } from 'translations/nationalities';
import classNames from 'classnames';
import { useDispatch, useSelector } from 'react-redux';
import { TypeOfKycDocument, VerifyAccount, selectVerifySubmitted, verifyAccountUser } from 'modules';
import { useHistory } from 'react-router';
import { setDocumentTitle } from 'helpers';
import { useTranslate } from 'hooks/useTranslate';
const DEFAULT_KYC_STEP = 1;
interface PersonalVerifyProps {
}

export type typeFCInputChange = (key: keyof VerifyAccount, value: string) => void;
export const NewPersonalVerify = (props: PersonalVerifyProps) => {
	setDocumentTitle("KYC");
	const intl = useIntl();
    const translate = useTranslate();
	// router
	const history = useHistory();

	// dispatch
	const dispatch = useDispatch();

	const [userVerifyAccount, setUserVerifyAccount] = React.useState<VerifyAccount>({
		nationality: '',
		fullname: '',
		date_of_birth: '',
		residential_address: '',
		postal_code: '',
		city: '',
		country: '',
		document: TypeOfKycDocument.Passport,
		document_number: '',
		photo_document: '',
		user_photo: '',
	});
	const [step, setStep] = React.useState<number>(DEFAULT_KYC_STEP);
	const [disableContinue, setDisableContinue] = React.useState(false);
	const [isSubmitClicked, setIsSubmitClicked] = React.useState(false);
	const inputChange: typeFCInputChange = (key, value) => {
		setUserVerifyAccount({
			...userVerifyAccount,
			[key]: value,
		});
	};

	const isDisableContinueButton = (step: number, verify: VerifyAccount) => {
		const xssRegex = new RegExp('<(|/|[^/>][^>]+|/[^>][^>]+)>');
		const REGEX_NUMBER = /^\d+$/;
		setDisableContinue(true);

		switch (step) {
			case 1:
				const isValidNationally = verify.nationality.length;
				const isValidFullName =
					!xssRegex.test(verify.fullname) && verify.fullname.length > 0 && !REGEX_NUMBER.test(verify.fullname);
				const isValidBirthDay = new Date() > (verify.date_of_birth ? new Date(verify.date_of_birth) : new Date());
				return !isValidNationally || !isValidFullName || !isValidBirthDay;
			case 2:
				const isValidAddress = !xssRegex.test(verify.residential_address) && verify.residential_address.length > 5;
				const isValidPostalCode = !xssRegex.test(verify.postal_code) && verify.postal_code.length;
				const isValidPostalCity = !xssRegex.test(verify.city) && verify.city.length && !REGEX_NUMBER.test(verify.city);
				return !isValidAddress || !isValidPostalCode || !isValidPostalCity;
			case 3:
				const isValidDocumentNumber = verify.document_number.length;
				return !isValidDocumentNumber;
			case 4:
				const isValidPhotoDocument = verify.photo_document !== '';
				return !isValidPhotoDocument;
			case 5:
				const isValidSefiePhoto = verify.user_photo !== '';
				return !isValidSefiePhoto;
			default:
				return false;
		}
	};

	React.useEffect(() => {
		const disable = isDisableContinueButton(step, userVerifyAccount);
		setDisableContinue(disable);
	}, [step, userVerifyAccount]);

	const goNextStep = () => {
		if (step < 6 && !disableContinue) {
			setStep(step + 1);
		}
	};

	const handleNavigateVerifyHome = () => {
		history.push('/profile');
	};

	const goBackStep = () => {
		if (step > 1) {
			setStep(step - 1);
		}else{
			history.push('/profile');
		}
	};

	const submit = () => {
		setIsSubmitClicked(true);
		dispatch(verifyAccountUser(userVerifyAccount));
	};

	const continueButtonClassName = classNames(
		disableContinue ? 'personal-verify__bottom__button__disabled' : 'personal-verify__bottom__button__enabled',
	);
	const HIDE_BACK_BUTTON_STEP = 1;
	const renderSwitchStep = () => {
		return (
		
				<div className="personal-verify__modal">
					{step != HIDE_BACK_BUTTON_STEP &&  <p onClick={isSubmitClicked ? handleNavigateVerifyHome : goBackStep} className='personal-verify__modal__back'>&larr; {translate('page.body.lunar.nav.back')}</p>}	
					{renderFormModal()}
					{step < 6 ? (
						<div className="d-flex flex-row justify-content-between align-items-center mt-3">
							<div>
								<button className={continueButtonClassName} onClick={goNextStep} disabled={disableContinue}>
									{intl.formatMessage({ id: 'kyc.screen.goNextStep' })}
								</button>
							</div>
						</div>
					) : null}
				</div>

		);
	};

	const renderFormModal = () => {
		const {
			fullname,
			postal_code,
			city,
			residential_address,
			photo_document,
			user_photo,
			document_number,
			document,
			date_of_birth,
			nationality
		} = userVerifyAccount;

		switch (step) {
			case 1:
				return (
					<IdentifyInformation
						inputChange={inputChange}
						nationality={nationality}
						fullName={fullname}
						dateOfBirth={date_of_birth}
					/>
				);
			case 2:
				return (
					<AddressInformation
						inputChange={inputChange}
						residentialAddress={residential_address}
						city={city}
						postalCode={postal_code}
					/>
				);
			case 3:
				return (
					<IdentifyVerification inputChange={inputChange} documentType={document} documentNumber={document_number} />
				);
			case 4:
				return <IdentifyGovernment inputChange={inputChange} photoDocument={photo_document} />;
			case 5:
				return <IdentifyGovernmentPhoto inputChange={inputChange} userPhoto={user_photo} />;
			case 6:
				return <VerificationConfirm kycData={userVerifyAccount} submit={submit} isSubmitClicked={isSubmitClicked} />;
			default:
				return null;
		}
	};

	return <div className="personal-verify">{renderSwitchStep()}</div>;
};
