import React from 'react';
import trophy from '../../../../../assets/images/competition/trophy.png';
import userGroup from '../../../../../assets/images/competition/user-group.png';
import { formatNumber } from 'helpers';
import { useTranslate } from 'hooks/useTranslate';
interface ParticipantsProps {
  numberOfJoin: number,
  numberOfAward: number,
  currency: string,
}
export const Participants = ({ numberOfJoin, numberOfAward, currency }: ParticipantsProps) => {
  const transalte = useTranslate();
  return (
    <div className="mobile-competition-detail_participants">
      <h4>{transalte('page.new.competition.prizes')}</h4>
      <div className="mobile-competition-detail_participants__content">
        <div className="mobile-competition-detail_participants__content__block">
          <div className='mobile-competition-detail_participants__content__block--label'>
            <img src={userGroup} alt="user group icon" />
            <div className="mobile-competition-detail_participants__content__block--description">
              <h5>{transalte('page.new.competition.participants')}</h5>
            </div>
          </div>
          <div className='mobile-competition-detail_participants__content__block--number'>
            <p>{formatNumber(numberOfJoin)}</p>
          </div>
        </div>
        <div className="mobile-competition-detail_participants__content__block">
          <div className='mobile-competition-detail_participants__content__block--label'>
            <img src={trophy} alt="trophy icon" />
            <div className="mobile-competition-detail_participants__content__block--description">
              <h5>{transalte('page.new.competition.pool')}</h5>
            </div>
          </div>
          <div className='mobile-competition-detail_participants__content__block--number'>
            <p>{formatNumber(numberOfAward)} {currency.toUpperCase()}</p>
          </div>
        </div>
      </div>
    </div>
  )
};
