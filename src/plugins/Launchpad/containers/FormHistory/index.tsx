import React, { useCallback, useMemo } from 'react';
import { FaCalculator, FaGift } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { useTranslate } from 'hooks/useTranslate';
import { ReactTable } from 'components/ReactTable';
import SessionStorePreSale from 'helpers/SessionStorePreSale';
import useDeepMemo from 'hooks/useDeepMemo';
import { useLaunchpadHistoryWorker } from 'hooks/useLaunchpadHistoryWorker';
import isEqual from 'lodash/isEqual';
import {
    selectLaunchpadDetailData,
    selectLaunchpadHistoryData,
    selectLaunchpadHistoryError,
} from 'modules/plugins/launchpad/selectors';
import { IHistory } from 'modules/plugins/launchpad';
import { formatNumber } from 'helpers/formatNumber';
import { PRESALE_DECIMAL } from 'plugins/Launchpad/constants';
import { selectUserLoggedIn } from 'modules/user/profile/selectors';
import StatusHistory from 'plugins/Launchpad/components/StatusHistory';
export interface FormHistoryProps {
    projectId: string;
}

const LIMIT = 10;

const FormHistory: React.FC<FormHistoryProps> = ({ projectId }) => {
    const translate = useTranslate();
    useLaunchpadHistoryWorker(projectId);
    const transactionIdsFromSession = SessionStorePreSale.getTransactionIds();
    const history = useSelector(selectLaunchpadHistoryData, isEqual);
    const error = useSelector(selectLaunchpadHistoryError);
    const launchpad = useSelector(selectLaunchpadDetailData, isEqual);
    const isLogin = useSelector(selectUserLoggedIn, isEqual);

    if (!isLogin) {
        return null;
    }
    // Table Columns Configuration
    const columns = useMemo(
        () => [
            {
                Header: translate('page.launchpad.history.transactionId'),
                accessor: 'transactionId',
            },
            { Header: translate('page.launchpad.history.purchase'), accessor: 'purchaseAmount' },
            {
                Header: translate('page.launchpad.history.totalTokensReceived'),
                accessor: 'totalTokensReceived',
            },
            {
                Header: translate('page.launchpad.history.transactionTime'),
                accessor: 'transactionTime',
            },
            { Header: translate('page.launchpad.history.status'), accessor: 'status' },
        ],
        [],
    );

    const _formatNumber = useCallback((value: number | string) => {
        return formatNumber(value, PRESALE_DECIMAL);
    }, []);

    // Process history data
    const formattedData = useDeepMemo(() => {
        return (history || []).map((item: IHistory) => {
            const isNew = transactionIdsFromSession.includes(item.transactionId);

            return {
                ...item,
                totalTokensReceived: (
                    <div className='d-flex align-items-center justify-content-between'>
                        <div className='form-history__info d-flex flex-column align-items-start'>
                            <div className='form-history__info--name'>
                                <span className='form-history__info__lable'>
                                    <FaCalculator /> {_formatNumber(item?.amount)}{' '}
                                    {launchpad?.tokenId?.toUpperCase()}
                                </span>
                            </div>
                            <div className='form-history__info__lable'>
                                <FaGift /> {_formatNumber(item?.bonusReceived)}{' '}
                                {launchpad?.tokenId?.toUpperCase()}
                            </div>
                        </div>
                        <div className='form-history__total-tokens'>
                            +{_formatNumber(item.totalTokensReceived)}
                            <img
                                src={launchpad?.tokenIcon || ''}
                                alt={launchpad?.tokenId?.toUpperCase()}
                            />
                        </div>
                    </div>
                ),
                purchaseAmount: (
                    <div className='form-history__purchase'>
                        -{_formatNumber(item.purchaseAmount)}
                        <img src={item.paymentDetails?.paymentIcon} alt='' />
                    </div>
                ),
                transactionId: (
                    <div className='form-history__transaction'>
                        {isNew && <span className='form-history__tooltip--new'>New</span>}
                        {item.transactionId}
                    </div>
                ),
                status: (
                    <StatusHistory status={item.status} error={item?.error || undefined} />
                ),
            };
        });
    }, [history, transactionIdsFromSession, launchpad?.tokenIcon]);

    // Handle Error State
    if (error) {
        return null;
    }

    return (
        <div className='form-history'>
            <div className='form-history__header'>
                <h2 className='form-history__title'>{translate('page.launchpad.history.title')}</h2>
            </div>
            <div className='form-history__container'>
                <ReactTable columns={columns} data={formattedData} limit={LIMIT} />
            </div>
        </div>
    );
};

export default React.memo(FormHistory);
