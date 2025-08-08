import React from 'react';
import { useSelector } from 'react-redux';
import ReactPaginate from 'react-paginate';
import { usePagination, useTable } from 'react-table';
import { LoadingGif } from 'components';
import { EmptyData } from 'components/EmptyData';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { selectReferralFriendsList, selectReferralFriendsLoading } from 'modules/plugins/referral';
import { BsArrowLeft, BsArrowRight } from 'react-icons/bs';
import { columns } from './constants';

const limit = 5;

const ReferralMobileFriends: React.FC = () => {
    const friendsList = useSelector(selectReferralFriendsList) || [];
    const loading = useSelector(selectReferralFriendsLoading);

    const {
        prepareRow,
        page,
        gotoPage,
        state: { pageIndex },
    } = useTable(
        {
            columns,
            data: friendsList,
            initialState: { pageIndex: 0, pageSize: limit },
            autoResetPage: false,
        },
        usePagination,
    );

    const handlePageClick = React.useCallback(({ selected }: { selected: number }) => {
        gotoPage(selected);
    }, []);

    const renderBodyTable = React.useCallback(() => {
        if (loading) {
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
                    const [ago, date] = row?.original?.date?.split(' - ');
                    return (
                        <div className='referralMobile-friends__card' key={row?.id}>
                            <div className='referralMobile-friends__card__row'>
                                <div className='referralMobile-friends__card__email'>
                                    {row?.original?.email}
                                </div>
                                <div className='referralMobile-friends__card__uid'>
                                    <span className='referralMobile-friends__card__lable'>
                                        ID:{' '}
                                    </span>{' '}
                                    {row?.original?.uid}
                                </div>
                            </div>

                            <div className='referralMobile-friends__card__row'>
                                <div className='referralMobile-friends__card__date'>
                                    {ago || ''}
                                </div>
                                <div className='referralMobile-friends__card__date'>
                                    {date || ''}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </>
        );
    }, [page, columns, loading]);

    return (
        <div className='referralMobile-friends'>
            <div className='referralMobile-friends__body'>{renderBodyTable()}</div>
            {friendsList.length > 0 && (
                <ReactPaginate
                    previousLabel={<BsArrowLeft />}
                    nextLabel={<BsArrowRight />}
                    breakLabel={'...'}
                    breakClassName={'break-me'}
                    pageCount={Math.ceil(friendsList.length / limit)}
                    marginPagesDisplayed={2}
                    pageRangeDisplayed={5}
                    onPageChange={handlePageClick}
                    containerClassName={'referralMobile-friends__pagination'}
                    activeClassName={'referralMobile-friends__active'}
                    forcePage={pageIndex}
                />
            )}
        </div>
    );
};

export default React.memo(ReferralMobileFriends);
