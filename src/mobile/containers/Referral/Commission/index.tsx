import { LoadingGif } from 'components';
import { EmptyData } from 'components/EmptyData';
import {
    selectReferralCommisionList,
    selectReferralCommisionLoading,
} from 'modules/plugins/referral';
import React from 'react';
import { BsArrowLeft, BsArrowRight } from 'react-icons/bs';
import ReactPaginate from 'react-paginate';
import { useSelector } from 'react-redux';
import { usePagination, useTable } from 'react-table';
import { columns } from './Constants';

const limit = 5;

const ReferralMobileCommission = () => {
    const commisionList = useSelector(selectReferralCommisionList) || [];
    const commisionLoading = useSelector(selectReferralCommisionLoading);

    const {
        prepareRow,
        page,
        gotoPage,
        state: { pageIndex },
    } = useTable(
        {
            columns,
            data: commisionList,
            initialState: { pageIndex: 0, pageSize: limit },
            autoResetPage: false,
        },
        usePagination,
    );

    const handlePageClick = React.useCallback(({ selected }: { selected: number }) => {
        gotoPage(selected);
    }, []);

    const renderBodyTable = React.useCallback(() => {
        if (commisionLoading) {
            return <LoadingGif />;
        }
        if (page.length === 0) {
            return (
                <td colSpan={columns.length}>
                    <EmptyData />
                </td>
            );
        }
        return (
            <>
                {page.map(row => {
                    prepareRow(row);
                    return (
                        <div className='referralMobile-commission__card' key={row?.id}>
                            <div className='referralMobile-commission__card__container referralMobile-commission__card__row'>
                                <div>
                                    <div className='referralMobile-commission__card__email'>
                                        {row?.original?.referral_email}
                                    </div>
                                    <div className='referralMobile-commission__card__date'>
                                        {row?.original?.date}
                                    </div>
                                </div>
                                <div
                                    className={`referralMobile-commission__card__status referralMobile-commission__card__status--${row?.original?.status}`}
                                >
                                    {row?.original?.status}
                                </div>
                            </div>
                            <div className='referralMobile-commission__card__footer'>
                                <div className='referralMobile-commission__card__row'>
                                    <div className='referralMobile-commission__card__total'>
                                        {row?.original?.total}{' '}
                                        {row?.original?.currency_id?.toUpperCase()}
                                    </div>
                                    <div className='referralMobile-commission__card__total'>
                                        {row?.original?.usd_value}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </>
        );
    }, [page, columns, commisionLoading]);

    return (
        <div className='referralMobile-commission'>
            <div className='referralMobile-commission__body'>{renderBodyTable()}</div>
            {commisionList.length > 0 && (
                <ReactPaginate
                    previousLabel={<BsArrowLeft />}
                    nextLabel={<BsArrowRight />}
                    breakLabel={'...'}
                    breakClassName={'break-me'}
                    pageCount={Math.ceil(commisionList.length / limit)}
                    marginPagesDisplayed={2}
                    pageRangeDisplayed={5}
                    onPageChange={handlePageClick}
                    containerClassName={'referralMobile-commission__pagination'}
                    activeClassName={'referralMobile-commission__active'}
                    forcePage={pageIndex}
                />
            )}
        </div>
    );
};

export default React.memo(ReferralMobileCommission);
