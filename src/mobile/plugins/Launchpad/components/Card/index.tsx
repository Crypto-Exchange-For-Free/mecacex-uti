import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTranslate } from 'hooks/useTranslate';
import { IProject, IStatus } from 'modules/plugins/launchpad';
import appRouter from 'routes/AppRoute';
import { presaleImageFactory } from 'assets/images/presale';
import StatusTag from '../StatusTag';
import Countdown from 'mobile/components/Countdown';
import LaunchpadMobileProcessBar from '../ProcessBar';
import { presaleMobileImageFactory } from 'mobile/assets/images/presale';

const NextIcon = presaleImageFactory['NextIcon'];
const bannerActive = presaleMobileImageFactory['Lbanner4'];
const bannerIncomimg = presaleMobileImageFactory['Lbanner2'];
const bannerEnd = presaleMobileImageFactory['Lbanner3'];

const LaunchpadMobileCard: React.FC<IProject> = ({
    description,
    endTime,
    pricePerToken,
    projectName,
    projectId,
    status,
    tokenId,
    totalSupply,
    tokenIcon,
    projectStatistics,
}) => {
    const translate = useTranslate();
    const isClosed: boolean = useMemo(() => status === IStatus.Completed, [status]);
    const isActive: boolean = useMemo(
        () => status === IStatus.Active || status === IStatus.Upcoming,
        [status],
    );

    const endTimeNumber = useMemo(() => Number(endTime), [endTime]);

    const renderBg = useMemo(() => {
        return {
            [IStatus.Active]: bannerActive,
            [IStatus.Upcoming]: bannerIncomimg,
            [IStatus.Completed]: bannerEnd,
        };
    }, []);

    return (
        <Link to={appRouter.getPreSaleDetailUrl(`${projectId}`)} className='launchpad-card-mobile'>
            <div className='launchpad-card-mobile__row'>
                <div className='launchpad-card-mobile__banner'>
                    <img
                        className='launchpad-card-mobile__banner__bg'
                        src={renderBg[status]}
                        alt={projectName}
                    />
                    <img
                        className='launchpad-card-mobile__banner__token'
                        src={tokenIcon}
                        alt='mecacex-lauchpad-token1'
                    />
                    <div className='launchpad-card-mobile__tag-container'>
                        <StatusTag status={status} />
                    </div>
                </div>
                <div className='launchpad-card-mobile__content'>
                    <h2 className='launchpad-card-mobile__title'>{projectName}</h2>
                    <p className='launchpad-card-mobile__subtitle'>{description}</p>
                </div>
            </div>

            <div className='launchpad-card-mobile__body'>
                <div className='launchpad-card-mobile__info'>
                    <div className='launchpad-card-mobile__info-container'>
                        <span className='launchpad-card-mobile__info-label'>
                            {translate('page.mobile.launchpad.info.salePrice')}
                        </span>
                        <span className='launchpad-card-mobile__info-value'>
                            {pricePerToken} USD
                        </span>
                    </div>
                    <div className='launchpad-card-mobile__info-container'>
                        <span className='launchpad-card-mobile__info-label'>
                            {translate('page.mobile.launchpad.info.participants')}
                        </span>
                        <span className='launchpad-card-mobile__info-value'>
                            {projectStatistics?.totalParticipants.toLocaleString()}{' '}
                            {translate('page.mobile.launchpad.user')}
                        </span>
                    </div>
                    <div className='launchpad-card-mobile__info-container'>
                        <span className='launchpad-card-mobile__info-label'>
                            {translate('page.mobile.launchpad.info.remaining')} /{' '}
                            {translate('page.mobile.launchpad.info.tokensOffered')}
                        </span>
                    </div>
                    <LaunchpadMobileProcessBar
                        maxValue={Number(totalSupply) || 0}
                        minValue={projectStatistics?.remainingTokens || 0}
                        status={status}
                    />
                </div>

                {!isClosed && (
                    <div className='launchpad-card-mobile__timer'>
                        <span>{translate('page.launchpad.timer.remaining')}</span>
                        <div className='launchpad-card-mobile__countdown'>
                            <Countdown isAnimation date={endTimeNumber} />
                        </div>
                    </div>
                )}

                <Link
                    to={appRouter.getPreSaleDetailUrl(`${projectId}`)}
                    className={`launchpad-card-mobile__link--active`}
                >
                    {translate('page.launchpad.link.viewMore')}
                    {isActive && <img src={NextIcon} alt='Mecacex-active' />}
                </Link>
            </div>
        </Link>
    );
};

export default React.memo(LaunchpadMobileCard);
