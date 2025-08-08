import React, { useMemo } from 'react';
import appRouter from 'routes/AppRoute';
import { Link } from 'react-router-dom';
import { useTranslate } from 'hooks/useTranslate';
import { IProject, IStatus } from 'modules/plugins/launchpad';
import { formatNumber } from 'helpers/formatNumber';
import { presaleImageFactory } from 'assets/images/presale';
import StatusTag from '../StatusTag';
import CountdownComponent from 'components/CountdownComponent';
import LaunchpadProcessBar from '../ProcessBar';
import { PRESALE_DECIMAL } from 'plugins/Launchpad/constants';

const bannerActive = presaleImageFactory['Lbanner5'];
const bannerIncomimg = presaleImageFactory['Lbanner2'];
const bannerEnd = presaleImageFactory['Lbanner3'];
const userIcon = presaleImageFactory['LbUserIcon'];
const priceIcon = presaleImageFactory['LbPriceIcon'];
const NextIcon = presaleImageFactory['NextIcon'];

const LaunchpadCard: React.FC<IProject> = ({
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
        <Link to={appRouter.getPreSaleDetailUrl(`${projectId}`)} className='launchpad-card'>
            <div className='launchpad-card__banner'>
                <img
                    className='launchpad-card__banner__bg'
                    src={renderBg[status]}
                    alt={projectName}
                />
                <div className='launchpad-card__banner__content'>
                    <img
                        className='launchpad-card__banner__token'
                        src={tokenIcon}
                        alt='mecacex-lauchpad-token1'
                    />
                    <h2 className='launchpad-card__banner__title'>{tokenId?.toUpperCase()}</h2>
                    <p className='launchpad-card__banner__price'>{translate('page.body.trade.header.markets.content.price')} {pricePerToken} USD</p>
                </div>

                <div className='launchpad-card__tag-container'>
                    <StatusTag status={status} />
                </div>
            </div>
            <div className='launchpad-card__body'>
                <div className='launchpad-card__body__row'>
                    <h2 className='launchpad-card__title'>{projectName}</h2>
                    {!isClosed && (
                        <div className='launchpad-card__timer'>
                            <div className='launchpad-card__countdown'>
                                <CountdownComponent isAnimation date={endTimeNumber} />
                            </div>
                        </div>
                    )}
                </div>
                <div className='launchpad-card__info'>
                    <p className='launchpad-card__subtitle'>{description}</p>
                    <div className='launchpad-card__info-container'>
                        <span className='launchpad-card__info-label'>
                            <img src={userIcon} alt='' />
                            {translate('page.launchpad.info.participants')}
                        </span>
                        <span className='launchpad-card__info-value'>
                            {formatNumber(projectStatistics?.totalParticipants) || 0} {translate('page.launchpad.user')}
                        </span>
                    </div>

                    <div className='launchpad-card__info-container'>
                        <span className='launchpad-card__info-label'>
                            <img src={priceIcon} alt='' />
                            {translate('page.launchpad.remaining')} /{' '}
                            {translate('page.launchpad.tokensOffered')}
                        </span>
                        <span className='launchpad-card__info-value'>
                            {formatNumber(Number(projectStatistics?.remainingTokens),PRESALE_DECIMAL) || 0} /{' '}
                            {formatNumber(totalSupply)} {tokenId?.toUpperCase()}
                        </span>
                    </div>

                    <div className='launchpad-card__info-container'>
                        <LaunchpadProcessBar
                            minValue={projectStatistics?.remainingTokens || 0}
                            maxValue={Number(totalSupply) || 0}
                            status={status}
                        />
                    </div>
                </div>

                <Link
                    to={appRouter.getPreSaleDetailUrl(`${projectId}`)}
                    className={`${
                        isActive ? 'launchpad-card__link--active' : 'launchpad-card__link'
                    }`}
                >
                    {translate('page.launchpad.link.viewMore')}
                    {isActive && <img src={NextIcon} alt='Mecacex-active' />}
                </Link>
            </div>
        </Link>
    );
};

export default React.memo(LaunchpadCard);
