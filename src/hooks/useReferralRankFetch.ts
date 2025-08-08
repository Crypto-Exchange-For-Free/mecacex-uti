import * as React from 'react';
import { useDispatch } from 'react-redux';
import { referralRanksFetch } from 'modules/plugins/referral';

export const useReferralRanksFetch = () => {
  const dispatch = useDispatch();

  React.useEffect(() => {
    dispatch(referralRanksFetch());
  }, []);
};
