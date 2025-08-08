import React from 'react';
import cup1 from "../../../../assets/images/competition/cup1.png";
import cup2 from "../../../../assets/images/competition/cup2.png";
import cup3 from "../../../../assets/images/competition/cup3.png";
import { RankTable } from "plugins/Competition/components/RankTable/RankTable";
import { formatNumber } from 'helpers';

// Constants
const RANK_ITEM_HEIGHT = 65;
const MAX_RANK_DISPLAYED = 10;
const CUP_BOTTOM_UNIT = 4;
const CUP_BOTTOM_OFFSET_TOP1 = 5;
const MIN_HEIGHT_OFFSET = 100;
const MIN_AWARD_HEIGHT_THRESHOLD = 5;
const CUP_IMAGES = [cup1, cup2, cup3];

export const TopPrizes = ({ style, getTopAwards, competitionItem }: any) => {
  const awardCount = competitionItem.awards.length;
  const limitedCount = Math.min(awardCount, MAX_RANK_DISPLAYED);

  const rankItemHeight = RANK_ITEM_HEIGHT * limitedCount;
  const cupBottom = limitedCount < MIN_AWARD_HEIGHT_THRESHOLD ? CUP_BOTTOM_UNIT * limitedCount + 3.5 : CUP_BOTTOM_UNIT * limitedCount;
  const minHeight = awardCount < MIN_AWARD_HEIGHT_THRESHOLD
    ? rankItemHeight + MIN_HEIGHT_OFFSET
    : rankItemHeight;

  return (
    <div
      className="desktop-competition-detail_top"
      style={{ ...style, minHeight: `${minHeight}px` }}
    >
      {[1, 2, 3].map((rank) => {
        const award = getTopAwards(rank);
        const bottomOffset = rank === 1 ? cupBottom + CUP_BOTTOM_OFFSET_TOP1 : cupBottom;

        return (
          <div
            key={rank}
            className={`desktop-competition-detail_top__cup cup-${rank}`}
            style={{ bottom: `${bottomOffset}rem` }}
          >
            <div className="desktop-competition-detail_top__cup__image-box">
              <img src={CUP_IMAGES[rank - 1]} alt={`Top ${rank} Cup`} />
              <div className={`desktop-competition-detail_top__cup__image-box__text text-${rank}`}>
                <p className="desktop-competition-detail_top__cup__image-box__text__top">TOP {rank}</p>
                <p className="desktop-competition-detail_top__cup__image-box__text__estimated">Estimated Reward</p>
                <p className="desktop-competition-detail_top__cup__image-box__text__reward">
                  {formatNumber(award?.prize)}
                </p>
                <p className="desktop-competition-detail_top__cup__image-box__text__currency">
                  {competitionItem.rewardCurrencyId.toUpperCase()}
                </p>
              </div>
            </div>
          </div>
        );
      })}

      <RankTable
        data={competitionItem.awards}
        currencyId={competitionItem.rewardCurrencyId}
      />
    </div>
  );
};
