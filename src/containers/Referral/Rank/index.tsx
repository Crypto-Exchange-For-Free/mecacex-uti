import React from 'react';
import Slider from 'react-slick';
import { useSelector } from 'react-redux';
import { useTranslate } from 'hooks/useTranslate';
import { selectReferralRankList } from 'modules/plugins/referral';
import ReferralIcons from 'assets/images/referral/ReferralIcons.svg';

const settings = {
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 4,
};

const ReferralRank: React.FC = () => {
  const translate = useTranslate();

  const ranks = useSelector(selectReferralRankList);

  if(!ranks || ranks.length === 0) {
    return null;
  }

  return (
    <div className="Referral-rank">
      {ranks && (
        <Slider {...settings} className="custom-slider">
          {ranks.map((item, index) => (
            <div key={index}>
              <div className="Referral-rank__card">
                <div className="Referral-rank__card__icon">
                  <img src={ReferralIcons} alt="" />
                  <span>{item.top}</span>
                </div>
                <div className="Referral-rank__warpper">
                  <div className="Referral-rank__row Referral-rank__card__top">
                    <h4>TOP {item.top}</h4>
                    <span>{translate('page.profile.referral.commission.title')}</span>
                  </div>
                  <div className="Referral-rank__row Referral-rank__row--bt Referral-rank__card__bt">
                    <span>{item.uid}</span>
                    <h4>{item.reward}</h4>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      )}
    </div>
  );
};

export default React.memo(ReferralRank);
