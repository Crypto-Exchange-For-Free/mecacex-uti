import React from 'react';
import { ReferralProfile } from './components/ReferralProfile';
import { ReferralBanner } from './components/BannerReferral';

const ReferralHero = () => {
  return (
    <div className='referral-hero'>
      <ReferralBanner />
      <ReferralProfile />
    </div>
  );
};

export default React.memo(ReferralHero);
