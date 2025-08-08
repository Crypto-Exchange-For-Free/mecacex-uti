import React from 'react';
import { IStatus } from 'modules/plugins/launchpad';
import { formatNumber } from 'helpers/formatNumber';
import { PRESALE_DECIMAL } from 'plugins/Launchpad/constants';

interface LaunchpadProcessBarProps {
    minValue: number;
    maxValue: number;
    status: IStatus;
}

const LaunchpadProcessBar: React.FC<LaunchpadProcessBarProps> = ({
    minValue,
    maxValue,
    status,
}) => {
    const progress = (minValue / maxValue) * 100;

    return (
        <div className={`launchpad-process-bar launchpad-process-bar--${status}`}>
            <div className='launchpad-process-bar__progress' style={{ width: `${progress}%` }} />
            <div
                className={`launchpad-process-bar__content launchpad-process-bar-mobile__content--${status}`}
            >
                {formatNumber(minValue, PRESALE_DECIMAL)} /{' '}
                {formatNumber(maxValue, PRESALE_DECIMAL)}
            </div>
        </div>
    );
};

export default React.memo(LaunchpadProcessBar);
