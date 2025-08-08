import React from 'react';
import cup2 from "../../../../../assets/images/competition/cup2.png";
import cup1 from "../../../../../assets/images/competition/cup1.png";
import cup3 from "../../../../../assets/images/competition/cup3.png";
import { RankTable } from "plugins/Competition/components/RankTable/RankTable";
import { formatNumber } from 'helpers';

// Constants
const RANK_ITEM_HEIGHT = 55;
const CUP_BOTTOM_UNIT = 3.6;
const CUP_BOTTOM_OFFSET_TOP1 = 1.5;
const CUP_MIN_HEIGHT_OFFSET = 80;
const CUP_BASE_OFFSET_SMALL = 3.5;
const AWARD_THRESHOLD = 5;

export const TopPrizes = ({ style, getTopAwards, competitionItem }: any) => {
  const awardCount = competitionItem.awards?.length;
  const rankItemHeight = RANK_ITEM_HEIGHT * awardCount;
  const cupBottomBase = awardCount < AWARD_THRESHOLD
    ? CUP_BOTTOM_UNIT * awardCount + CUP_BASE_OFFSET_SMALL
    : CUP_BOTTOM_UNIT * awardCount;
  const minHeight = awardCount < AWARD_THRESHOLD
    ? rankItemHeight + CUP_MIN_HEIGHT_OFFSET
    : rankItemHeight;

  const cupImages = [cup1, cup2, cup3];

  return (
    <div className="mobile-competition-detail_top" style={{ ...style, minHeight: `${minHeight}px` }}>
      {[1, 2, 3].map((rank) => {
        const award = getTopAwards(rank);
        const image = cupImages[rank - 1];
        const bottom = rank === 1 ? cupBottomBase + CUP_BOTTOM_OFFSET_TOP1 : cupBottomBase;

        return (
          <div
            key={rank}
            className={`mobile-competition-detail_top__cup cup-${rank}`}
            style={{ bottom: `${bottom}rem` }}
          >
            <div className="mobile-competition-detail_top__cup__image-box">
              <img src={image} alt={`cup ${rank}`} />
              <div className={`mobile-competition-detail_top__cup__image-box__text text-${rank}`}>
                <p className="mobile-competition-detail_top__cup__image-box__text__top">TOP {rank}</p>
                <p className="mobile-competition-detail_top__cup__image-box__text__reward">
                  {formatNumber(award?.prize)}
                </p>
                <p className="mobile-competition-detail_top__cup__image-box__text__currency">
                  {competitionItem.rewardCurrencyId}
                </p>
              </div>
            </div>
          </div>
        );
      })}

      <RankTable data={competitionItem.awards} currencyId={competitionItem.rewardCurrencyId} />
    </div>
  );
};
