import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { ReactTable } from 'components/ReactTable';
import { selectReferralReward, selectReferralRewardLoading } from 'modules/plugins/referral';
import { useTranslate } from 'hooks/useTranslate';

const ReferralReward: React.FC = () => {
    const isLoading = useSelector(selectReferralRewardLoading);
    const rewards = useSelector(selectReferralReward);

    const translate = useTranslate();

    const RewardColumns = useMemo(() => {
        return [
            {
                Header: translate('page.profile.referral.top'),
                accessor: 'top',
            },
            {
                Header: translate('page.profile.referral.season'),
                accessor: 'season',
            },
            {
                Header: translate('page.profile.referral.rewardAmount'),
                accessor: 'reward_amount',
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
    }, []);

    const data = useMemo(() => {
        return rewards?.map(item => {
            return {
                ...item,
                top: (
                    <div className='Referral-reward__number'>
                        <span>{item?.top}</span>
                    </div>
                ),
                status: (
                    <div
                        className={`Referral-reward__status Referral-reward__status--${item?.status?.toLowerCase()}`}
                    >
                        {item?.status}
                    </div>
                ),
                currency_id: (
                    <div className={`Referral-reward__currency`}>
                        {item?.currency_id?.toUpperCase()}
                    </div>
                ),
                reward_amount: (
                    <div className={`Referral-reward__amount`}>
                        {item?.reward_amount} {item?.currency_id?.toUpperCase()}
                    </div>
                ),
            };
        });
    }, [rewards]);

    return (
        <div className='Referral-reward'>
            <ReactTable
                columns={RewardColumns}
                data={data || []}
                isLoading={isLoading}
                animation={true}
                hightlight
            />
        </div>
    );
};

export default ReferralReward;
