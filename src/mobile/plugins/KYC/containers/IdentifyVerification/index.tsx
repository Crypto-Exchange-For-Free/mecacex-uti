import React from 'react';
import classNames from 'classnames';
import { useIntl } from 'react-intl';
import { TypeOfKycDocument } from 'modules';
import _startCase from 'lodash/startCase';
import { typeFCInputChange } from 'plugins/KYC';
import { RadioSelected } from 'assets/icons/RadioSelected';
import { RadioNotSelected } from 'assets/icons/RadioNotSelected';
import FolderOpenIcon from 'assets/icons/FolderOpenIcon';
import FolderCloseIcon from 'assets/icons/FolderCloseIcon';
import { useTranslate } from 'hooks/useTranslate';
interface IdentifyVerificationProps {
    inputChange: typeFCInputChange;
    documentNumber: string;
    documentType: TypeOfKycDocument;
}

export const MobileIdentifyVerification = (props: IdentifyVerificationProps) => {
    const { inputChange, documentNumber, documentType } = props;
    const translate = useTranslate();

    const handleSelectPassport = () => {
        inputChange('document', TypeOfKycDocument.Passport);
    };
    const handleSelectDriver = () => {
        inputChange('document', TypeOfKycDocument.Driver);
    };
    const handleSelectIdentifyCard = () => {
        inputChange('document', TypeOfKycDocument.IdentifyCard);
    };
    const passportClassName = classNames(
        documentType === TypeOfKycDocument.Passport ? 'passport__actived' : '',
    );
    const driverClassName = classNames(
        documentType === TypeOfKycDocument.Driver ? 'driver__actived' : '',
    );
    const identifyCardClassName = classNames(
        documentType === TypeOfKycDocument.IdentifyCard ? 'identify__actived' : '',
    );
    return (
        <div className='mobile-identify-verification'>
            <div className='mobile-identify-verification__form'>
                <h2 className='mb-5'>
                {translate( 'kyc.screen.IdentifyVerification.heading' )}  
                </h2>
                <h4> {translate( 'kyc.screen.VerificationConfirm.identify' )}  </h4>
            </div>
            <div className='mt-3'>
                <div className='form-group'>
                    <label className='text-white' htmlFor='name'>
                        {`${_startCase(documentType)} Number`}
                    </label>
                    <input
                        autoFocus
                        type='text'
                        className='form-control'
                        name='residential_address'
                        onChange={e => inputChange('document_number', e.target.value)}
                        value={documentNumber}
                        placeholder={`Enter your ${_startCase(documentType)} number`}
                    />
                </div>
            </div>
            <div className='mobile-identify-verification__document-photo-type'>
                <div
                    className={`document-photo-type__group ${passportClassName}`}
                    onClick={handleSelectPassport}
                >
                    <div className='document-photo-type__group__name'>
                       { documentType === TypeOfKycDocument.Passport ? <FolderOpenIcon/> : <FolderCloseIcon/> }
                        <p className={passportClassName} style={{ marginLeft: 10 }}>
                            {translate( 'kyc.screen.IdentifyVerification.passport' )}
                        </p>
                    </div>
                    <div className='document-photo-type__group__stick'>
                    {documentType === TypeOfKycDocument.Passport ? <RadioSelected/> : <RadioNotSelected/>}
                    </div>
                </div>
                <div
                    className={`document-photo-type__group ${driverClassName}`}
                    onClick={handleSelectDriver}
                >
                    <div className='document-photo-type__group__name'>
                    { documentType === TypeOfKycDocument.Driver ? <FolderOpenIcon/> : <FolderCloseIcon/> }
                        <p className={driverClassName} style={{ marginLeft: 10 }}>
                            {translate( 'kyc.screen.IdentifyVerification.Driver’sLicense' )}
                        </p>
                    </div>
                    <div className='document-photo-type__group__stick'>
                    {documentType === TypeOfKycDocument.Driver ? <RadioSelected/> : <RadioNotSelected/>}
                    </div>
                </div>
                <div
                    className={`document-photo-type__group ${identifyCardClassName}`}
                    onClick={handleSelectIdentifyCard}
                >
                    <div className='document-photo-type__group__name'>
                    { documentType === TypeOfKycDocument.IdentifyCard ? <FolderOpenIcon/> : <FolderCloseIcon/> }
                        <p className={identifyCardClassName} style={{ marginLeft: 10 }}>
                             {translate( 'kyc.screen.IdentifyVerification.IdentityCard' )}
                        </p>
                    </div>
                    <div className='document-photo-type__group__stick'>
                    {documentType === TypeOfKycDocument.IdentifyCard ? <RadioSelected/> : <RadioNotSelected/>}
                    </div>
                </div>
            </div>
        </div>
    );
};
