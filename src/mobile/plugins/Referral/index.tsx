import React from 'react';
import AppTabs, { TabItem } from 'components/AppTabs';
import { useTranslate } from 'hooks/useTranslate';
import { useDocumentTitle } from 'hooks/useDocumentTitle';
import { useReferralDashboardFetch } from 'hooks/useReferralDashboardFetch';
import { useReferralRanksFetch } from 'hooks/useReferralRankFetch';
import { ReferralMobileBanner } from 'mobile/containers/Referral/BannerReferral';
import ReferralMobileCommission from 'mobile/containers/Referral/Commission';
import ReferralMobileDashboard from 'mobile/containers/Referral/Dashboard';
import ReferralMobileFriends from 'mobile/containers/Referral/Friends';
import ReferralMobileRanking from 'mobile/containers/Referral/Ranking';
import { ReferralMobileProfile } from 'mobile/containers/Referral/ReferralProfile';
import ReferralMobileReward from 'mobile/containers/Referral/Reward';
import { BsArrowDown } from 'react-icons/bs';

export const ReferralMobileScreen: React.FC = () => {
    //  call site effects
    useDocumentTitle('Referral');
    const translate = useTranslate();
    const [isCheck, setIsCheck] = React.useState<boolean>(false);
    const tabsRef = React.useRef<HTMLDivElement>(null);
    
    useReferralDashboardFetch();
    useReferralRanksFetch();
    // state

    const tabs: TabItem[] = [
        {
            label: translate('page.mobile.referral.overview'),
            content: <ReferralMobileDashboard/>,
            value: 'overview',
        },
        {
            label: translate('page.mobile.referral.referrals'),
            content: <ReferralMobileFriends />,
            value: 'referrals',
        },
        {
            label: translate('page.mobile.referral.reward'),
            content: <ReferralMobileReward />,
            value: 'reward',
        },
        {
            label: translate('page.mobile.referral.commission'),
            content: <ReferralMobileCommission />,
            value: 'commission',
        },
    ];

    const handleScrollButtonClick = () => {
        if (tabsRef?.current) {
            tabsRef.current.scrollIntoView({ behavior: 'smooth' });
        }
        setIsCheck(true);
    };

    return (
        <div className='referral-mobile'>
            <ReferralMobileBanner />
            <ReferralMobileProfile />
            <ReferralMobileRanking />
            {!isCheck && (
                <button className='referral-mobile__scrollButton' onClick={handleScrollButtonClick}>
                    <BsArrowDown className='referral-mobile__scrollButton__icon' />
                    {translate('page.profile.referral.dashboard')}
                </button>
            )}

            <div className='referral-mobile__tabs' ref={tabsRef}>
                <div className='referral-mobile__tabs__title'>
                    {translate('page.profile.referral.dashboard')}
                </div>
                <AppTabs tabList={tabs} />
            </div>
        </div>
    );
};

export default React.memo(ReferralMobileScreen);
