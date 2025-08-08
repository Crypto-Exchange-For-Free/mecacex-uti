import * as React from 'react';
import ReactTooltip from 'react-tooltip';
import { useDocumentTitle } from 'hooks';
import { useReferralDashboardFetch } from 'hooks/useReferralDashboardFetch';
import { useReferralRanksFetch } from 'hooks/useReferralRankFetch';
import ReferralHero from 'containers/Referral/Hero';
import ReferralRank from 'containers/Referral/Rank';
import ReferralTabs from 'containers/Referral/Tabs';

export const ReferralScreen: React.FC = () => {
	useDocumentTitle('Referral');
	useReferralDashboardFetch();
	useReferralRanksFetch();

	return (
		<div className="referral">
			<ReferralHero />
			<ReferralRank />
			<ReferralTabs />
			<ReactTooltip />
		</div>
	);
};
