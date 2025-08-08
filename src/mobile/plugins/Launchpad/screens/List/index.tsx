import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useFetchLaunchpad } from 'hooks/useFetchLaunchpad';
import { useTranslate } from 'hooks/useTranslate';
import { selectLaunchpadData } from 'modules/plugins/launchpad';
import LaunchpadCard from 'mobile/plugins/Launchpad/components/Card';
import { useDocumentTitle } from 'hooks/useDocumentTitle';
import { EmptyData } from 'components/EmptyData';

const LaunchpadMobileScreen = () => {
    useFetchLaunchpad();
    useDocumentTitle(`MecaCEX Exchange: Token Presale`);
    const translate = useTranslate();
    const launchpads = useSelector(selectLaunchpadData);

    const formatLaunchpads = useMemo(
        () => [
            ...(launchpads?.inProgress || []),
            ...(launchpads?.coming || []),
            ...(launchpads?.completed || []),
        ],
        [launchpads?.inProgress, launchpads?.coming, launchpads?.completed],
    );

    return (
        <div className='launchpad-mobile'>
            <div className='launchpad-mobile__container'>
                <div className='launchpad-mobile__title'>
                    {translate('page.mobile.launchpad.title')}
                </div>
            </div>

            <div className='launchpad-mobile__list'>
                {formatLaunchpads.length > 0 ? (
                    formatLaunchpads.map((launchpad, index) => (
                        <LaunchpadCard key={`launchpad-${index}`} {...launchpad} />
                    ))
                ) : (
                    <div className='launchpad-mobile__no-data'>
                        <EmptyData />
                    </div>
                )}
            </div>
        </div>
    );
};

export default React.memo(LaunchpadMobileScreen);
