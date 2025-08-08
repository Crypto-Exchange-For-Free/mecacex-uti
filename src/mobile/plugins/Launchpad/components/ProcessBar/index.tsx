import React from 'react';
import { formatNumber } from 'helpers';
import { IStatus } from 'modules/plugins/launchpad';
import { PRESALE_DECIMAL } from '../../constants';

interface LaunchpadProcessBarProps {
    minValue: number;
    maxValue: number;
    status: IStatus;
}

const LaunchpadMobileProcessBar: React.FC<LaunchpadProcessBarProps> = ({
    minValue,
    maxValue,
    status,
}) => {
    const progress = (minValue / maxValue) * 100;

    return (
        <div className={`launchpad-process-bar-mobile launchpad-process-bar-mobile--${status}`}>
            <div className='launchpad-process-bar-mobile__progress' style={{ width: `${progress}%` }} >
            </div>
            <div className={`launchpad-process-bar-mobile__content launchpad-process-bar-mobile__content--${status}`}>
                {formatNumber(minValue,PRESALE_DECIMAL)} / {formatNumber(maxValue,PRESALE_DECIMAL)}
            </div>
        </div>
    );
};

export default React.memo(LaunchpadMobileProcessBar);
