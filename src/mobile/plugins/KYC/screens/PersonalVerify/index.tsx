import React from 'react';
import { useIntl } from 'react-intl';
import classNames from 'classnames';
import { useDispatch } from 'react-redux';
import { TypeOfKycDocument, VerifyAccount, verifyAccountUser } from 'modules';
import { useHistory } from 'react-router';
import {
    MobileIdentifyInformation,
    MobileAddressInformation,
    MobileIdentifyVerification,
    MobileIdentifyPhotoUpload,
    MobileSelfiePhotoUpload,
    MobileVerificationConfirm,
} from '../../containers';;
import BackIcon from 'assets/icons/BackIcon';
import { useTranslate } from 'hooks/useTranslate';
const DEFAULT_KYC_STEP = 1;
interface VerifyState extends VerifyAccount{
    fileIdentityName?: string;
    fileSelfieName?: string;
}
export type typeStateChange = (key: keyof VerifyState, value: string) => void;
export const MobilePersonalVerify = () => {
    
    const translate = useTranslate();

    // history
    const history = useHistory();

    // dispatch
    const dispatch = useDispatch();

    const [userVerifyAccount, setUserVerifyAccount] = React.useState<VerifyState>({
        nationality: '',
        fullname: '',
        date_of_birth: '',
        residential_address: '',
        postal_code: '',
        city: '',
        country: '',
        document: TypeOfKycDocument.Passport,
        photo_document: '',
        user_photo: '',
        document_number: '',
        fileIdentityName: '',
        fileSelfieName:'',

    });
    const [step, setStep] = React.useState<number>(DEFAULT_KYC_STEP);
    const [isClickedSubmit, setIsClickedSubmit] = React.useState(false);
    const [disableContinue, setDisableContinue] = React.useState(false);
    const inputChange: typeStateChange = (key, value) => {
        setUserVerifyAccount(prevState => ({
            ...prevState,
            [key]: value,
        }));
    };
    const isDisableContinueButton = (step: number, verify: VerifyAccount) => {
        const xssRegex = new RegExp('<(|/|[^/>][^>]+|/[^>][^>]+)>');
        const REGEX_NUMBER = /^\d+$/;
        setDisableContinue(true);
        const nameToCheck = verify.fullname.trim();
        switch (step) {
            case 1:
                const isValidNationally = verify.nationality.length;
                const isValidFullName =
                    !xssRegex.test(nameToCheck) &&
                    nameToCheck.length > 0 &&
                    !REGEX_NUMBER.test(nameToCheck);
                const isValidBirthDay =
                    new Date() >
                    (verify.date_of_birth ? new Date(verify.date_of_birth) : new Date());
                return !isValidNationally || !isValidFullName || !isValidBirthDay;
            case 2:
                const isValidAddress =
                    !xssRegex.test(verify.residential_address) &&
                    verify.residential_address.length > 5;
                const isValidPostalCode =
                    !xssRegex.test(verify.postal_code) && verify.postal_code.length;
                const isValidPostalCity =
                    !xssRegex.test(verify.city) &&
                    verify.city.length &&
                    !REGEX_NUMBER.test(verify.city);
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

    const goBackStep = () => {
        if (step > 1) {
            setStep(step - 1);
        } else {
            history.push('/profile');
        }
    };

    const handleNavigateVerifyHome = () => {
        history.push('/profile');
    };

    const submit = () => {
        setIsClickedSubmit(true);
        delete userVerifyAccount.fileIdentityName;
        delete userVerifyAccount.fileSelfieName;
        dispatch(verifyAccountUser(userVerifyAccount));
        
    };

    const continueButtonClassName = classNames(
        disableContinue
            ? 'mobile-personal-verify__bottom__button__disabled'
            : 'mobile-personal-verify__bottom__button__enabled',
    );

    const renderSwitchStep = () => {
        return <div className='mobile-personal-verify__modal'>{renderFormModal()}</div>;
    };
    const renderFormModal = () => {
        const {
            fullname,
            postal_code,
            city,
            nationality,
            residential_address,
            photo_document,
            document_number,
            document,
            date_of_birth,
            fileIdentityName,
            fileSelfieName
        } = userVerifyAccount;
        switch (step) {
            case 1:
                return (
                    <MobileIdentifyInformation
                        inputChange={inputChange}
                        nationality={nationality}
                        fullName={fullname}
                        dateOfBirth={date_of_birth}
                    />
                );
            case 2:
                return (
                    <MobileAddressInformation
                        inputChange={inputChange}
                        residentialAddress={residential_address}
                        city={city}
                        postalCode={postal_code}
                    />
                );
            case 3:
                return (
                    <MobileIdentifyVerification
                        inputChange={inputChange}
                        documentType={document}
                        documentNumber={document_number}
                    />
                );
            case 4:
                return (
                    <MobileIdentifyPhotoUpload
                        inputChange={inputChange}
                        photoDocument={photo_document}
                        fileIdentityName={fileIdentityName}
                    />
                );
            case 5:
                return <MobileSelfiePhotoUpload inputChange={inputChange} fileSelfieName={fileSelfieName} />;
            case 6:
                return (
                    <MobileVerificationConfirm
                        isSubmitClicked={isClickedSubmit}
                        kycData={userVerifyAccount}
                        submit={submit}
                    />
                );
            default:
                return null;
        }
    };
    return (
        <div className='mobile-personal-verify'>
            <div className='container'>
                <div className='row'>
                    <div className='col-12'>
                        <div className='mb-1'>
                            <BackIcon
                                onClick={isClickedSubmit ? handleNavigateVerifyHome : goBackStep}
                            />
                        </div>

                        {renderSwitchStep()}
                    </div>
                </div>
            </div>
            {step < 6 ? (
                <div className='d-flex justify-content-end align-items-center w-100 mt-3'>
                    <button
                        className={continueButtonClassName}
                        onClick={goNextStep}
                        disabled={disableContinue}
                    >
                      {translate( 'kyc.screen.goNextStep' )} 
                    </button>
                </div>
            ) : null}
        </div>
    );
};
