import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { useFetchLaunchpad } from 'hooks/useFetchLaunchpad';
import { useTranslate } from 'hooks/useTranslate';
import { selectLaunchpadData } from 'modules/plugins/launchpad';
import LaunchpadCard from 'plugins/Launchpad/components/Card';
import appRouter from 'routes/AppRoute';
import { useDocumentTitle } from 'hooks/useDocumentTitle';
import { EmptyData } from 'components/EmptyData';

const LaunchpadScreen = () => {
    useFetchLaunchpad();

    const translate = useTranslate();
    const launchpads = useSelector(selectLaunchpadData);
    useDocumentTitle(`MecaCEX Exchange: Token Presale`);
    const formatLaunchpads = useMemo(() => [
        ...(launchpads?.inProgress || []),
        ...(launchpads?.coming || []),
        ...(launchpads?.completed || []),
    ], [launchpads?.inProgress, launchpads?.coming, launchpads?.completed]);

    return (
        <div className='launchpad'>
            <div className='launchpad__breadcrumb'>
                <span>
                    <Link to={appRouter.marketBaseURL} className='launchpad__breadcrumb-link'>
                        <span>{translate('page.launchpad.breadcrumb.homepage')}</span>
                    </Link>
                    <span className='launchpad__breadcrumb-separator'>/</span>
                </span>
                <span>
                    <span className='launchpad__breadcrumb-link launchpad__breadcrumb-title'>
                        <span>{translate('page.launchpad.breadcrumb.title')}</span>
                    </span>
                </span>
            </div>
            <div className='launchpad__container'>
                <div className='launchpad__title'>
                    {translate('page.launchpad.breadcrumb.title')}
                </div>
            </div>

            <div className='launchpad__list'>
                {formatLaunchpads.length > 0 ? (
                    formatLaunchpads.map((launchpad, index) => (
                        <LaunchpadCard key={`launchpad-${index}`} {...launchpad} />
                    ))
                ) : (
                    <div className='launchpad__no-data'>
                        <EmptyData />
                    </div>
                )}
            </div>
        </div>
    );
};

export default React.memo(LaunchpadScreen);
