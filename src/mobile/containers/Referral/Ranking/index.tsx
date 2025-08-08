import React from 'react';
import { useSelector } from 'react-redux';
import { useTranslate } from 'hooks/useTranslate';
import GiftIcon from 'mobile/assets/icons/Referral/GiftIcon';
import { EmptyData } from 'components/EmptyData';
import { selectReferralRankList } from 'modules/plugins/referral';
import { FaChartLine } from 'react-icons/fa';

const ReferralMobileRanking = () => {
    const ranks = useSelector(selectReferralRankList);
    const translate = useTranslate();
    if (!ranks || ranks.length === 0) {
        return null;
    }

    return (
        <div className='ReferralMobile-ranking'>
            <div className='ReferralMobile-ranking__title'>{translate('page.profile.referral.rank')}</div>
            <div className='ReferralMobile-ranking__group'>
                {ranks?.length > 0 ? (
                    ranks?.map(item => {
                        return (
                            <div className='ReferralMobile-ranking__card'>
                                <div className='ReferralMobile-ranking__number'>
                                    <span>{item?.top}</span>
                                </div>
                                <div className='ReferralMobile-ranking__card__info'>
                                    <div className='ReferralMobile-ranking__card__row'>
                                        <div className='ReferralMobile-ranking__card__uid'>
                                            {item?.uid}
                                        </div>
                                        <div className='ReferralMobile-ranking__card__currency'>
                                            <GiftIcon />
                                            {item?.reward}
                                        </div>
                                    </div>

                                    <div className='ReferralMobile-ranking__card__row'>
                                        <div className='ReferralMobile-ranking__card__currency'>
                                            <FaChartLine />
                                            <span>{item?.total_trade_amount}</span>
                                        </div>
                                        <div className='ReferralMobile-ranking__card__date'>
                                            <span>{item?.distribute_date}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <EmptyData />
                )}
            </div>
        </div>
    );
};

export default React.memo(ReferralMobileRanking);
