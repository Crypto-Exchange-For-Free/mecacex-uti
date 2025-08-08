import React, { useCallback, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { selectUserLoggedIn } from 'modules/user/profile/selectors';
import { EmptyData } from 'components/EmptyData';
import { useTranslate } from 'hooks/useTranslate';
import { selectReferralDashborad } from 'modules/plugins/referral';

const ReferralMobileDashboard = () => {
    const dashborard = useSelector(selectReferralDashborad);
    const isLogin = useSelector(selectUserLoggedIn);
    const translate = useTranslate();

    const DashboardData = useMemo(() => {
        return [
            {
                name: translate('page.mobile.referral.tradedReferralCount'),
                value: `${dashborard?.data?.traded_referral_count || 0}`,
            },
            {
                name: translate('page.mobile.referral.estimatedEarnings'),
                value: `~${dashborard?.data?.estimated_earnings || 0}`,
            },
            {
                name: translate('page.mobile.referral.friendsCommission'),
                value: `${dashborard?.data?.commissions?.length || 0} ${translate(
                    'page.mobile.referral.commission',
                )}`,
            },
        ];
    }, [dashborard]);

    const renderDashboardBody = useCallback(() => {
        if (!isLogin) {
            return <EmptyData />;
        }

        if (DashboardData.length === 0) {
            return <EmptyData />;
        }

        return (
            <div className='ReferralMobile-dartboard__body'>
                {DashboardData.map((metric, index) => (
                    <div key={index} className='ReferralMobile-dartboard__card'>
                        <div className='ReferralMobile-dartboard__lable'>{metric?.name}</div>
                        <div className='ReferralMobile-dartboard__title'>{metric?.value}</div>
                    </div>
                )) || <EmptyData />}
            </div>
        );
    }, [isLogin, DashboardData]);

    return <div className='ReferralMobile-dartboard'>{renderDashboardBody()}</div>;
};

export default React.memo(ReferralMobileDashboard);
