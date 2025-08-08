import React, { useCallback, useMemo, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import appRouter from 'routes/AppRoute';
import { LoadingGif } from 'components/LoadingGif';
import { useFetchDetailLaunchpad } from 'hooks/useFetchDetailLaunchpad';
import { useTranslate } from 'hooks/useTranslate';
import {
    hideModal,
    LaunchpadPaymentFetchPayload,
    launchpadPaymentPost,
    launchpadPaymentReset,
    resetEstimateBonus,
    selectLaunchpadDetailData,
} from 'modules/plugins/launchpad';
import StatusTag from 'plugins/Launchpad/components/StatusTag';
import FormHistory from 'plugins/Launchpad/containers/FormHistory';
import FormTrade from 'plugins/Launchpad/containers/FormTrade';
import PaymentModal from 'plugins/Launchpad/containers/PaymentModal';
import ProcessBar from 'plugins/Launchpad/components/ProcessBar';
import { formatNumber } from 'helpers';
import { PRESALE_DECIMAL } from 'plugins/Launchpad/constants';
import { presaleImageFactory } from 'assets/images/presale';
import { useDocumentTitle } from 'hooks/useDocumentTitle';

const banner = presaleImageFactory['BannerDetail'];
const bannerDetail = presaleImageFactory['Lbanner5'];

const LaunchpadDetailScreen = () => {
    const { id } = useParams<{ id: string }>();
    const translate = useTranslate();
    const launchpadDetail = useSelector(selectLaunchpadDetailData);
    const dispatch = useDispatch();
    useDocumentTitle(`MecaCEX Exchange: ${launchpadDetail?.projectName} | Token Presale`);

    const formHistoryRef = useRef<HTMLDivElement>(null);

    const projectId = useMemo(() => id, [id]);
    useFetchDetailLaunchpad(projectId);

    // handle Modal function
    const handlePayment = useCallback(
        ({ paymentAmount, paymentMethodId, projectId }: LaunchpadPaymentFetchPayload) => {
            dispatch(
                launchpadPaymentPost({
                    projectId: projectId,
                    paymentMethodId: paymentMethodId,
                    paymentAmount: paymentAmount,
                }),
            );
            if (formHistoryRef.current) {
                formHistoryRef.current.scrollIntoView({ behavior: 'smooth' });
            }
        },
        [],
    );

    const handleClose = () => {
        dispatch(launchpadPaymentReset());
        dispatch(hideModal());
        dispatch(resetEstimateBonus());
    };

    if (!launchpadDetail) {
        return <LoadingGif />;
    }

    const {
        projectName,
        tokenIcon,
        description,
        socialMetaJson,
        status,
        totalSupply,
        pricePerToken,
        tokenId,
        projectStatistics,
    } = launchpadDetail;

    const _formatDate = (timestamp: number) => {
        const date = new Date(timestamp);
        return date.toLocaleString();
    };

    return (
        <div className='launchpad-detail'>
            <div className='launchpad-detail__breadcrumb'>
                <span>
                    <Link
                        to={appRouter.preSaleUrl}
                        className='launchpad-detail__breadcrumb-link launchpad-detail__breadcrumb-title'
                    >
                        <span>{translate('page.launchpad.breadcrumb.title')}</span>
                    </Link>
                    <span className='launchpad-detail__breadcrumb-separator'>/</span>
                </span>
                <span>
                    <span className='launchpad-detail__breadcrumb-link launchpad-detail__breadcrumb-title'>
                        <span>{translate('page.launchpad.breadcrumb.title.detail')}</span>
                    </span>
                </span>
            </div>
            <div className='launchpad-detail__title'>
                {translate('page.launchpad.breadcrumb.title')}
            </div>
            <div className='launchpad-detail__info'>
                <div className='launchpad-detail__info-header'>
                    <div className='launchpad-detail__banner'>
                        <img
                            className='launchpad-detail__banner__bg'
                            src={bannerDetail}
                            alt={projectName}
                        />
                        <img
                            className='launchpad-detail__banner__token'
                            src={tokenIcon}
                            alt='mecacex-lauchpad-token1'
                        />
                    </div>
                    <div className='launchpad-detail__info-content'>
                        <div className='launchpad-detail__info-content__header'>
                            <div className='launchpad-detail__info-content-wapper'>
                                <h2 className='launchpad-detail__info-content__name'>
                                    {projectName}
                                </h2>
                                <StatusTag status={status} />
                            </div>
                        </div>

                        <p className='launchpad-detail__info-content__description'>{description}</p>
                        <div className='launchpad-detail__info-links'>
                            {socialMetaJson?.website_url && (
                                <a
                                    target='_blank'
                                    href={socialMetaJson.website_url}
                                    className='launchpad-detail__info-links__item'
                                >
                                    {translate('page.launchpad.website')}
                                </a>
                            )}
                            {socialMetaJson?.whitepaper_url && (
                                <a
                                    target='_blank'
                                    href={socialMetaJson.whitepaper_url}
                                    className='launchpad-detail__info-links__item'
                                >
                                    {translate('page.launchpad.whitepaper')}
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                <div className='launchpad-detail__status'>
                    <div className='launchpad-detail__status-item'>
                        <span className='launchpad-detail__status-label'>
                            {translate('page.launchpad.type')}
                        </span>
                        <span className='launchpad-detail__status-value'>
                            {translate('page.launchpad.title')}
                        </span>
                    </div>
                    <div className='launchpad-detail__status-item'>
                        <span className='launchpad-detail__status-label'>
                            {translate('page.launchpad.salePrice')}
                        </span>
                        <span className='launchpad-detail__status-value'>{pricePerToken} USD</span>
                    </div>
                    <div className='launchpad-detail__status-item'>
                        <span className='launchpad-detail__status-label'>
                            {translate('page.launchpad.remaining')} /{' '}
                            {translate('page.launchpad.tokensOffered')}
                        </span>
                        <ProcessBar
                            minValue={launchpadDetail?.projectStatistics?.remainingTokens || 0}
                            maxValue={Number(launchpadDetail?.totalSupply) || 0}
                            status={launchpadDetail?.status}
                        />
                    </div>
                    <div className='launchpad-detail__status-item'>
                        <span className='launchpad-detail__status-label'>
                            {translate('page.launchpad.participants')}
                        </span>
                        <span className='launchpad-detail__status-value'>
                            {projectStatistics?.totalParticipants}{' '}
                            {translate('page.launchpad.user')}
                        </span>
                    </div>
                </div>

                <div className='launchpad-detail__container'>
                    <div className='launchpad-detail__timeline'>
                        <h2 className='launchpad-detail__timeline__title'>
                            {translate('page.launchpad.registrationTimeline')}
                        </h2>
                        {/* <!-- Step 1 --> */}
                        <div className={`timeline-step ${status == 'upcoming' ? 'active' : ''}`}>
                            <div className='timeline-step__number'>1</div>
                            <div className='timeline-step__content'>
                                <h3>
                                    {`${tokenId}`?.toUpperCase()}{' '}
                                    {translate('page.launchpad.holdingCalculationPeriod')}
                                </h3>
                            </div>
                        </div>

                        {/*  step 2 */}
                        <div className={`timeline-step ${status == 'active' ? 'active' : ''}`}>
                            <div className='timeline-step__number'>2</div>
                            <div className='timeline-step__content'>
                                <h3>{translate('page.launchpad.registrationPeriod')}</h3>

                                <p>
                                    {typeof launchpadDetail?.startTime === 'number'
                                        ? _formatDate(launchpadDetail.startTime)
                                        : translate('page.launchpad.invalidDate')}
                                </p>

                                <p className='timeline-step__note'>
                                    {translate('page.launchpad.useSpecifiedCoin')}{' '}
                                    {`${tokenId}`?.toUpperCase()}
                                </p>
                                <div className='launchpad-detail__wrapper'>
                                    {launchpadDetail?.status === 'active' && (
                                        <div className='launchpad-detail__wrapper__container'>
                                            <FormTrade
                                                projectId={launchpadDetail.projectId || ''}
                                            />
                                        </div>
                                    )}
                                    <div
                                        className={`launchpad-detail__trade__form ${
                                            launchpadDetail?.status !== 'active'
                                                ? 'launchpad-detail__trade__form--row'
                                                : ''
                                        }`}
                                    >
                                        <div className='launchpad-detail__view'>
                                            <img src={banner} alt='' />
                                            <div className='launchpad-detail__view__container'>
                                                <div className='launchpad-detail__banner__group'>
                                                    <div className='launchpad-detail__view__title'>
                                                        {translate('page.launchpad.tokensOffered')}
                                                    </div>
                                                    <div className='launchpad-detail__view__description'>
                                                        {formatNumber(totalSupply, PRESALE_DECIMAL)}{' '}
                                                        {`${tokenId}`?.toUpperCase()}
                                                    </div>
                                                </div>
                                                <div className='launchpad-detail__banner__group'>
                                                    <div className='launchpad-detail__view__title'>
                                                        {translate('page.launchpad.price')}
                                                    </div>
                                                    <div className='launchpad-detail__view__description'>
                                                        {formatNumber(
                                                            pricePerToken,
                                                            PRESALE_DECIMAL,
                                                        )}{' '}
                                                        USD
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/*  step 3 */}
                        <div className={`timeline-step ${status == 'completed' ? 'active' : ''}`}>
                            <div className='timeline-step__number'>3</div>
                            <div className='timeline-step__content'>
                                <h3>{translate('page.launchpad.finalTokenAllocation')}</h3>
                                <p>
                                    {typeof launchpadDetail?.endTime === 'number'
                                        ? _formatDate(launchpadDetail.endTime)
                                        : translate('page.launchpad.invalidDate')}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div ref={formHistoryRef}>
                <FormHistory projectId={projectId} />
            </div>
            <PaymentModal onSubmit={handlePayment} onClose={handleClose} />
        </div>
    );
};

export default LaunchpadDetailScreen;
