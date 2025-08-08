import React, { memo, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { ReactTable } from 'components/ReactTable';
import { selectReferralFriendsList, selectReferralFriendsLoading } from 'modules/plugins/referral';
import { useTranslate } from 'hooks/useTranslate';

export const ReferralInvite: React.FC = memo(() => {
    const friendsList = useSelector(selectReferralFriendsList);
    const friendsLoading = useSelector(selectReferralFriendsLoading);
    const translate = useTranslate();

    const columns = useMemo(() => {
        return [
            {
                Header: translate('page.profile.referral.email'),
                accessor: 'email',
            },
            {
                Header: translate('page.profile.referral.uid'),
                accessor: 'uid',
            },
            {
                Header: translate('page.profile.referral.date'),
                accessor: 'date',
            },
        ];
    }, []);

    return (
        <div className='Referral-tabs__referral'>
            <ReactTable
                columns={columns}
                data={friendsList || []}
                isLoading={friendsLoading}
                animation={true}
                hightlight
            />
        </div>
    );
});
