import React from 'react';
import trophy from '../../../../assets/images/competition/trophy.png';
import userGroup from '../../../../assets/images/competition/user-group.png';
import { formatNumber } from 'helpers';
import { useTranslate } from 'hooks/useTranslate';

interface ParticipantsProps {
  numberOfJoin: number;
  numberOfAward: number;
  currency: string;
}

export const Participants = ({ numberOfJoin, numberOfAward, currency }: ParticipantsProps) => {
  const translate = useTranslate();

  return (
    <div className="desktop-competition-detail_participants">
      <h4>{translate('page.new.competition.prizes')}</h4>
      <div className="desktop-competition-detail_participants__content">
        <div className="desktop-competition-detail_participants__content__quantity">
          <img src={trophy} alt="trophy icon" />
          <div className="desktop-competition-detail_participants__content__quantity--description">
            <h5>{translate('page.new.competition.participants')}</h5>
            <p>{formatNumber(numberOfJoin)}</p>
          </div>
        </div>
        <div className="desktop-competition-detail_participants__content__pool">
          <img src={userGroup} alt="user group icon" />
          <div className="desktop-competition-detail_participants__content__quantity--description">
            <h5>{translate('page.new.competition.pool')}</h5>
            <p>
              {formatNumber(numberOfAward)} {currency.toUpperCase()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
