import { LoadingGif } from 'components/LoadingGif';
import { useFetchDetailLaunchpad } from 'hooks/useFetchDetailLaunchpad';
import { useTranslate } from 'hooks/useTranslate';
import {
    hideModal,
    IStatus,
    selectLaunchpadDetailData,
    selectLaunchpadPaymentModal,
    showModal,
} from 'modules/plugins/launchpad';
import React, { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

import FormTrade from 'mobile/plugins/Launchpad/containers/FormTrade';
import ProcessBar from '../../components/ProcessBar';
import FormHistoryMobile from '../../containers/FormHistory';
import FormBonus from '../../containers/FormBonus';
import { presaleImageFactory } from 'assets/images/presale';
import { presaleMobileImageFactory } from 'mobile/assets/images/presale';
import { useDocumentTitle } from 'hooks/useDocumentTitle';

const NextIcon = presaleImageFactory['NextIcon'];
const bannerActive = presaleMobileImageFactory['Lbanner4'];
const bannerIncomimg = presaleMobileImageFactory['Lbanner2'];
const bannerEnd = presaleMobileImageFactory['Lbanner3'];

const renderBg = {
    [IStatus.Active]: bannerActive,
    [IStatus.Upcoming]: bannerIncomimg,
    [IStatus.Completed]: bannerEnd,
};

export enum Tab {
    INFO = 'info',
    BONUS = 'bonus',
    HISTORY = 'history',
}

const LaunchpadDetailMobileScreen = () => {
    const { id } = useParams<{ id: string }>();

    const projectId = useMemo(() => id, [id]);
    useFetchDetailLaunchpad(projectId);

    const distchpad = useDispatch();
    const translate = useTranslate();

    const launchpadDetail = useSelector(selectLaunchpadDetailData);
    useDocumentTitle(`MecaCEX Exchange: ${launchpadDetail?.projectName} | Token Presale`);
    const modal = useSelector(selectLaunchpadPaymentModal);
    const [activeTab, setActiveTab] = useState<Tab>(Tab.INFO);

    if (!launchpadDetail) {
        return (
            <div>
                <LoadingGif />
            </div>
        );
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

    const onClose = () => {
        distchpad(hideModal());
    };

    const onOpen = () => {
        distchpad(showModal());
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case Tab.INFO:
                return (
                    <div className='launchpad-detail-mobile__info'>
                        <div className='launchpad-detail-mobile__info-header'>
                            <div className='launchpad-detail-mobile__banner'>
                                <img
                                    className='launchpad-detail-mobile__banner__bg'
                                    src={renderBg[status || '']}
                                    alt={projectName}
                                />
                                <img
                                    className='launchpad-detail-mobile__banner__token'
                                    src={tokenIcon}
                                    alt='mecacex-lauchpad-token1'
                                />
                            </div>
                            <div className='launchpad-detail-mobile__info-content'>
                                <div className='launchpad-detail-mobile__info-content__header'>
                                    <div className='launchpad-detail-mobile__info-content-wapper'>
                                        <h2 className='launchpad-detail-mobile__info-content__name'>
                                            {projectName}
                                        </h2>
                                    </div>
                                </div>

                                <p className='launchpad-detail-mobile__info-content__description'>
                                    {description}
                                </p>
                                <div className='launchpad-detail-mobile__info-links'>
                                    {socialMetaJson?.website_url && (
                                        <a
                                            target='_blank'
                                            href={socialMetaJson.website_url}
                                            className='launchpad-detail-mobile__info-links__item'
                                        >
                                            {translate('page.mobile.launchpad.website')}
                                        </a>
                                    )}
                                    {socialMetaJson?.whitepaper_url && (
                                        <a
                                            target='_blank'
                                            href={socialMetaJson.whitepaper_url}
                                            className='launchpad-detail-mobile__info-links__item'
                                        >
                                            {translate('page.mobile.launchpad.whitepaper')}
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className='launchpad-detail-mobile__status'>
                            <div className='launchpad-detail-mobile__status-item'>
                                <span className='launchpad-detail-mobile__status-label'>
                                    {translate('page.mobile.launchpad.type')}
                                </span>
                                <span className='launchpad-detail-mobile__status-value'>
                                    {translate('page.mobile.launchpad.title')}
                                </span>
                            </div>
                            <div className='launchpad-detail-mobile__status-item'>
                                <span className='launchpad-detail-mobile__status-label'>
                                    {translate('page.mobile.launchpad.salePrice')}
                                </span>
                                <span className='launchpad-detail-mobile__status-value'>
                                    {pricePerToken} USD
                                </span>
                            </div>
                            <div className='launchpad-detail-mobile__status-item'>
                                <span className='launchpad-detail-mobile__status-label'>
                                    {translate('page.mobile.launchpad.participants')}
                                </span>
                                <span className='launchpad-detail-mobile__status-value'>
                                    {projectStatistics?.totalParticipants}{' '}
                                    {translate('page.mobile.launchpad.user')}
                                </span>
                            </div>
                            <div className='launchpad-detail-mobile__status-item'>
                                <span className='launchpad-detail-mobile__status-label'>
                                    {translate('page.mobile.launchpad.tokensOffered')} /{' '}
                                    {translate('page.mobile.launchpad.remaining')}
                                </span>
                            </div>

                            <ProcessBar
                                minValue={projectStatistics?.remainingTokens || 0}
                                maxValue={Number(totalSupply) || 0}
                                status={status}
                            />
                        </div>

                        <div className='launchpad-detail-mobile__container'>
                            <div className='launchpad-detail-mobile__timeline'>
                                <h2 className='launchpad-detail-mobile__timeline__title'>
                                    {translate('page.mobile.launchpad.registrationTimeline')}
                                </h2>
                                {/* <!-- Step 1 --> */}
                                <div
                                    className={`timeline-step-mobile ${
                                        status == 'upcoming' ? 'active' : ''
                                    }`}
                                >
                                    <div className='timeline-step-mobile__number'>1</div>
                                    <div className='timeline-step-mobile__content'>
                                        <h3>
                                            {`${tokenId}`?.toUpperCase()}{' '}
                                            {translate(
                                                'page.mobile.launchpad.holdingCalculationPeriod',
                                            )}
                                        </h3>
                                    </div>
                                </div>

                                {/*  step 2 */}
                                <div
                                    className={`timeline-step-mobile ${
                                        status == 'active' ? 'active' : ''
                                    }`}
                                >
                                    <div className='timeline-step-mobile__number'>2</div>
                                    <div className='timeline-step-mobile__content'>
                                        <h3>
                                            {translate('page.mobile.launchpad.registrationPeriod')}
                                        </h3>

                                        <p>
                                            {typeof launchpadDetail?.startTime === 'number'
                                                ? _formatDate(launchpadDetail.startTime)
                                                : translate('page.mobile.launchpad.invalidDate')}
                                        </p>

                                        {launchpadDetail?.status === 'active' && (
                                            <div
                                                className='launchpad-detail-mobile__button'
                                                onClick={onOpen}
                                            >
                                                {translate('page.mobile.launchpad.history.buynow')}
                                                <img src={NextIcon} alt={'Mecacex'} />
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/*  step 3 */}
                                <div
                                    className={`timeline-step-mobile ${
                                        status == 'completed' ? 'active' : ''
                                    }`}
                                >
                                    <div className='timeline-step-mobile__number'>3</div>
                                    <div className='timeline-step-mobile__content'>
                                        <h3>
                                            {translate(
                                                'page.mobile.launchpad.finalTokenAllocation',
                                            )}
                                        </h3>
                                        <p>
                                            {typeof launchpadDetail?.endTime === 'number'
                                                ? _formatDate(launchpadDetail.endTime)
                                                : translate('page.mobile.launchpad.invalidDate')}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case Tab.BONUS:
                return <FormBonus />;
            case Tab.HISTORY:
                return <FormHistoryMobile projectId={id} />;
            default:
                return null;
        }
    };

    return (
        <div className='launchpad-detail-mobile'>
            <div className='launchpad-detail-mobile__header'>
                <div className='launchpad-detail-mobile__title'>
                    {translate('page.mobile.launchpad.breadcrumb.title')}
                </div>
            </div>
            <div className='launchpad-detail-mobile__tab'>
                <div
                    className={`launchpad-detail-mobile__tab__item ${
                        activeTab === Tab.INFO ? 'active' : ''
                    }`}
                    onClick={() => setActiveTab(Tab.INFO)}
                >
                    {translate('page.mobile.launchpad.tab.info')}
                </div>
                <div
                    className={`launchpad-detail-mobile__tab__item ${
                        activeTab === Tab.BONUS ? 'active' : ''
                    }`}
                    onClick={() => setActiveTab(Tab.BONUS)}
                >
                    {translate('page.mobile.launchpad.tab.bonus')}
                </div>
                <div
                    className={`launchpad-detail-mobile__tab__item ${
                        activeTab === Tab.HISTORY ? 'active' : ''
                    }`}
                    onClick={() => setActiveTab(Tab.HISTORY)}
                >
                    {translate('page.mobile.launchpad.tab.history')}
                </div>
            </div>
            {renderTabContent()}
            {launchpadDetail?.status === 'active' && (
                <div className='launchpad-detail-mobile__wrapper__container'>
                    <FormTrade
                        projectId={launchpadDetail.projectId || ''}
                        isOpen={modal.hiden}
                        onClose={onClose}
                        goToHistory={() => setActiveTab(Tab.HISTORY)}
                    />
                </div>
            )}
        </div>
    );
};

export default React.memo(LaunchpadDetailMobileScreen);
