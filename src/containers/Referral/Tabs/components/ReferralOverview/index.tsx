import React, { useMemo } from 'react';
import { useTranslate } from 'hooks/useTranslate';
import { useSelector } from 'react-redux';
import { selectUserLoggedIn } from 'modules';
import { selectReferralDashborad } from 'modules/plugins/referral';

export const ReferralOverview: React.FC = React.memo(() => {
  const translate = useTranslate();
  const isLogin = useSelector(selectUserLoggedIn);
  const dashboard = useSelector(selectReferralDashborad);

  const overviewTabs = useMemo(
    () => [
      {
        name: translate('page.profile.referral.overview.estimatedValue'),
        value: `${dashboard?.data?.today_commissions.length || 0}`,
      },
      {
        name: translate('page.profile.referral.overview.yesterday'),
        value: dashboard.data?.estimated_earnings || 0,
      },
      {
        name: translate('page.profile.referral.overview.referralFriend'),
        value: `${dashboard?.data?.referral_history?.length || 0}`,
      },
      {
        name: translate('page.profile.referral.overview.tradeFriend'),
        value: `${dashboard?.data?.commissions?.length || 0}`,
      },
    ],
    [dashboard, isLogin],
  );

  return (
    <div className='Referral-tabs__overview'>
      {overviewTabs.map((metric, index) => (
        <div key={index} className='Referral-tabs__overview__card'>
          <div className='Referral-tabs__overview__lable'>{metric.name}</div>
          <div className='Referral-tabs__overview__title'>{metric.value}</div>
        </div>
      ))}
    </div>
  );
});
