import React, { useCallback, useMemo } from 'react';
import { useTable, usePagination } from 'react-table';
import { useSelector } from 'react-redux';
import { useTranslate } from 'hooks/useTranslate';
import { LoadingGif } from 'components/LoadingGif';
import {
    selectLaunchpadDetailData,
    selectLaunchpadHistoryData,
    selectLaunchpadHistoryError,
    selectLaunchpadHistoryLoading,
} from 'modules/plugins/launchpad/selectors';
import SessionStorePreSale from 'helpers/SessionStorePreSale';
import useDeepMemo from 'hooks/useDeepMemo';
import { useLaunchpadHistoryWorker } from 'hooks/useLaunchpadHistoryWorker';
import isEqual from 'lodash/isEqual';
import { formatNumber } from 'helpers/formatNumber';
import { PRESALE_DECIMAL } from '../../constants';
import { IStatusHistory } from 'modules/plugins/launchpad';

const LIMIT = 15;

interface FormHistoryMobileProps {
    projectId: string;
}

const FormHistoryMobile: React.FC<FormHistoryMobileProps> = ({ projectId }) => {
    const translate = useTranslate();
    const history = useSelector(selectLaunchpadHistoryData, isEqual);
    const loading = useSelector(selectLaunchpadHistoryLoading);
    const error = useSelector(selectLaunchpadHistoryError);
    const lauchpad = useSelector(selectLaunchpadDetailData, isEqual);
    const transactionIdsFromSession = SessionStorePreSale.getTransactionIds();
    useLaunchpadHistoryWorker(projectId);

    const mappingHistory = useMemo(() => {
        return {
            [IStatusHistory.Pending]: 'page.mobile.launchpad.status.pending',
            [IStatusHistory.Completed]: 'page.mobile.launchpad.status.success',
            [IStatusHistory.Failed]: 'page.mobile.launchpad.status.failed',
        };
    }, []);

    const _formatNumber = useCallback((value: number | string) => {
        return formatNumber(value, PRESALE_DECIMAL);
    }, []);

    const columns = useDeepMemo(() => {
        return [
            {
                Header: 'Details',
                accessor: 'details',
                Cell: ({ row }: any) => {
                    const isNew = transactionIdsFromSession.includes(row?.original?.transactionId);
                    return (
                        <div className='form-history-mobile__details'>
                            {isNew && <div className='form-history-mobile__new-label'>New</div>}
                            <strong>{row?.original?.transactionId}</strong>

                            <div className='currency'>
                                {_formatNumber(row.original.purchaseAmount)}{' '}
                                {row.original.paymentDetails?.paymentToken?.toUpperCase()}/
                                <span className='currency-highlight'>
                                    {_formatNumber(row.original.totalTokensReceived)}{' '}
                                    {lauchpad?.tokenId?.toUpperCase()}
                                </span>
                            </div>
                        </div>
                    );
                },
            },
            {
                Header: 'Info',
                accessor: 'info',
                Cell: ({ row }: any) => (
                    <div className='form-history-mobile__info'>
                        <span className='bonus'>
                            Bonus:{' '}
                            <span className='bonus--hightline'>
                                {_formatNumber(row.original.bonusReceived)}%
                            </span>
                        </span>
                        <span className='date'>{row.original.transactionTime}</span>
                        <span className={`status status--${row.original.status}`}>
                            {translate(mappingHistory[row.original.status])}
                        </span>
                    </div>
                ),
            },
        ];
    }, [history, transactionIdsFromSession]);

    const data = useDeepMemo(() => history || [], [history]);
    const isLoading = useMemo(() => loading && data.length! == 0, [loading, data]);
    const {
        getTableProps,
        getTableBodyProps,
        page,
        prepareRow,
        nextPage,
        previousPage,
        canNextPage,
        canPreviousPage,
        pageOptions,
        state: { pageIndex },
        gotoPage,
    } = useTable({ columns, data, initialState: { pageSize: LIMIT } }, usePagination);

    if (isLoading) return <LoadingGif />;
    if (error) return null;

    return (
        <div className='form-history-mobile'>
            <div className='form-history-mobile__container'>
                <div className='form-history-mobile__header'>
                    <div className='form-history-mobile__header__title'>
                        {translate('page.mobile.launchpad.history.details')}
                    </div>
                    <div className='form-history-mobile__header__title'>
                        {translate('page.mobile.launchpad.history.currency')}
                    </div>
                    <div className='form-history-mobile__header__title'>
                        {translate('page.mobile.launchpad.history.bonus')}
                    </div>
                    <div className='form-history-mobile__header__title'>
                        {translate('page.mobile.launchpad.history.status')}
                    </div>
                </div>
                <table {...getTableProps()} className='form-history-mobile__table'>
                    <tbody {...getTableBodyProps()}>
                        {page.map(row => {
                            prepareRow(row);
                            return (
                                <tr {...row.getRowProps()} className='table-row'>
                                    {row.cells.map(cell => (
                                        <td {...cell.getCellProps()}>{cell.render('Cell')}</td>
                                    ))}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            <div className='pagination'>
                <button onClick={previousPage} disabled={!canPreviousPage}>
                    {'<'}
                </button>
                {pageOptions.map(pageNumber => (
                    <button
                        key={pageNumber}
                        onClick={() => gotoPage(pageNumber)}
                        className={pageIndex === pageNumber ? 'active' : ''}
                    >
                        {pageNumber + 1}
                    </button>
                ))}
                <button onClick={nextPage} disabled={!canNextPage}>
                    {'>'}
                </button>
            </div>
        </div>
    );
};

export default React.memo(FormHistoryMobile);
