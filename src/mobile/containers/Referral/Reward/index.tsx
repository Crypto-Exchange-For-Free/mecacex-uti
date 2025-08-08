import React, { useCallback } from 'react';
import { useSelector } from 'react-redux';
import ReactPaginate from 'react-paginate';
import { EmptyData } from 'components/EmptyData';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { selectUserLoggedIn } from 'modules/user/profile';
import { selectReferralReward } from 'modules/plugins/referral';
import { BsArrowLeft, BsArrowRight } from 'react-icons/bs';
import { formatDate } from './helpers/formatDate';

const limit = 5;

const ReferralMobileReward = () => {
    const rewardList = useSelector(selectReferralReward) || [];
    const isLogin = useSelector(selectUserLoggedIn);
    const [pageIndex, setPageIndex] = React.useState(0);

    const handlePageClick = useCallback(({ selected }: { selected: number }) => {
        setPageIndex(selected);
    }, []);

    const renderRewardBody = useCallback(() => {
        if (!isLogin) {
            return <EmptyData />;
        }

        const currentPageData = rewardList.slice(pageIndex * limit, (pageIndex + 1) * limit);

        return currentPageData.length ? (
            <div className='ReferralMobile-reward__body'>
                {currentPageData.map((item, index) => {
                    const [ago, date] = item.date.split(' - ');
                    return (
                        <div key={index} className='ReferralMobile-reward__card'>
                            <div className='ReferralMobile-reward__content'>
                                <div className='ReferralMobile-reward__number'>{item?.top}</div>
                                <div className='ReferralMobile-reward__warpper'>
                                    <div className='ReferralMobile-reward__row ReferralMobile-reward__row--flexstart'>
                                        <div className='ReferralMobile-reward__amount'>
                                            {item?.reward_amount} {item?.currency_id?.toUpperCase()}
                                        </div>
                                        <div className='ReferralMobile-reward__date'>
                                            {date || ''}
                                        </div>
                                    </div>
                                    <div className='ReferralMobile-reward__row'>
                                        <div className='ReferralMobile-reward__ago'>
                                            {ago || ''}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div
                                className={`ReferralMobile-reward__status ReferralMobile-reward__status--${item?.status?.toLowerCase()}`}
                            >
                                {item?.status?.toLowerCase()}
                            </div>
                        </div>
                    );
                })}
            </div>
        ) : (
            <EmptyData />
        );
    }, [isLogin, pageIndex, rewardList]);

    return (
        <div className='ReferralMobile-reward'>
            {renderRewardBody()}
            {rewardList.length > 0 && (
                <ReactPaginate
                    previousLabel={<BsArrowLeft />}
                    nextLabel={<BsArrowRight />}
                    breakLabel={'...'}
                    breakClassName={'break-me'}
                    pageCount={Math.ceil(rewardList?.length / limit)}
                    marginPagesDisplayed={2}
                    pageRangeDisplayed={5}
                    onPageChange={handlePageClick}
                    containerClassName={'ReferralMobile-reward__pagination'}
                    activeClassName={'ReferralMobile-reward__active'}
                    forcePage={pageIndex}
                />
            )}
        </div>
    );
};

export default React.memo(ReferralMobileReward);
