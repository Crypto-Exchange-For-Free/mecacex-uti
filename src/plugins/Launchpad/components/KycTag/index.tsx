import React from 'react';
import CheckIcon from 'plugins/Launchpad/assets/CheckIcon.svg';
import UnCheckIcon from 'plugins/Launchpad/assets/Uncheck.svg';

export interface KycTagProps {
    status: boolean;
}

const KycTag: React.FC<KycTagProps> = ({ status }) => {
    if (status) {
        return (
            <div className='kyc-status'>
                <img src={CheckIcon} alt='' />
                KYC Verified
            </div>
        );
    }
    return (
        <div className='kyc-status kyc-status--not-verified'>
            <img src={UnCheckIcon} alt='' />
            KYC Verified
        </div>
    );
};

export default KycTag;
