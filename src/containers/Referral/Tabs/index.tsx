import React, { useCallback, useMemo, useState } from 'react';
import { useTranslate } from 'hooks/useTranslate';
import { DistributionTable } from './components/DistributionTable';
import { ReferralInvite } from './components/ReferralInvite';
import { ReferralOverview } from './components/ReferralOverview';
import ReferralReward from './components/ReferralReward';

// Correctly define the enum
enum ReferralTab {
  Overview = 'overview',
  Referral = 'referral',
  Commission = 'commission',
  Reward = 'reward',
}

const ReferralTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ReferralTab>(ReferralTab.Overview);
  const translate = useTranslate();

  const tabs = useMemo(() => [
    { type: ReferralTab.Overview, label: translate('page.profile.referral.overview'), component: <ReferralOverview /> },
    { type: ReferralTab.Referral, label: translate('page.profile.referral.history'), component: <ReferralInvite /> },
    { type: ReferralTab.Reward, label: translate('page.profile.referral.reward'), component: <ReferralReward /> },
    { type: ReferralTab.Commission, label: translate('page.profile.referral.commission.tab'), component: <DistributionTable /> },
  ], []);

  const handleTabClick = useCallback((tab: ReferralTab) => {
    setActiveTab(tab);
  }, []);

  const renderTabSelect = useCallback(() => {
    const activeTabObject = tabs.find(tab => tab.type === activeTab);
    return activeTabObject?.component || null;
  }, [activeTab]);

  return (
    <div className='Referral-tabs'>
      <div className='Referral-tabs__header'>
        {tabs.map(tab => (
          <div
            key={tab.type}
            className={`Referral-tabs__header__item ${activeTab === tab.type ? 'active' : ''}`}
            onClick={() => handleTabClick(tab.type)}
          >
            {tab.label}
          </div>
        ))}
      </div>
      <div className='Referral-tabs__body'>{renderTabSelect()}</div>
    </div>
  );
};

export default React.memo(ReferralTabs);
