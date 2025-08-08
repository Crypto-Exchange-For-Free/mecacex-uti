import * as React from 'react';
import { useDispatch } from 'react-redux';
import { referralDashboardFetch } from 'modules/plugins/referral';

export const useReferralDashboardFetch = () => {
  const dispatch = useDispatch();

  React.useEffect(() => {
    dispatch(referralDashboardFetch());
  }, []);
};
