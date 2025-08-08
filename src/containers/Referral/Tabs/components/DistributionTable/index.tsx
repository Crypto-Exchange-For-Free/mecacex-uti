import React, { memo, useMemo } from 'react';
import { ReactTable } from 'components/ReactTable';
import {
  selectReferralCommisionList,
  selectReferralCommisionLoading,
} from 'modules/plugins/referral';
import { useSelector } from 'react-redux';
import { useTranslate } from 'hooks/useTranslate';

export const DistributionTable: React.FC = memo(() => {
  const commisionList = useSelector(selectReferralCommisionList);
  const commisionLoading = useSelector(selectReferralCommisionLoading);
  const translate = useTranslate();

  const columns = useMemo(() => {
    return [
      {
        Header: translate('page.profile.referral.email'),
        accessor: 'referral_email',
      },
      {
        Header: translate('page.profile.referral.uid'),
        accessor: 'referral_uid',
      },
      {
        Header: translate('page.profile.referral.currency'),
        accessor: 'currency',
      },
      {
        Header: translate('page.profile.referral.estimatedUSD'),
        accessor: 'esimated',
      },
      {
        Header: translate('page.profile.referral.date'),
        accessor: 'date',
      },
      {
        Header: translate('page.profile.referral.status'),
        accessor: 'status',
      },
    ];
  }, [translate]);

  const commisionData = useMemo(() => {
    return commisionList?.map(item => ({
      ...item,
      status: (
        <div
          className={`Referral-tabs__status Referral-tabs__status--${item.status.toLocaleLowerCase()}`}
        >
          {item?.status}
        </div>
      ),
      currency: (
        <div className={`Referral-tabs__currency`}>
          {' '}
          ~ {item?.total} {item?.currency_id?.toUpperCase()}
        </div>
      ),
      esimated: <div className={`Referral-tabs__currency`}> ~ {item?.usd_value}</div>,
    }));
  }, [commisionList]);

  return (
    <div className='Distribution-table'>
      <ReactTable columns={columns} data={commisionData || []} isLoading={commisionLoading} animation={true} hightlight />
    </div>
  );
});
