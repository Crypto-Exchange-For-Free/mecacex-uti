import React from 'react';
import { useTranslate } from 'hooks/useTranslate';

interface ReadyToWinProps {
  updateTime: string;
  isUpdating: boolean;
  style: React.CSSProperties;
}

export const ReadyToWin = ({ style, updateTime, isUpdating }: ReadyToWinProps) => {
  const translate = useTranslate();

  return (
    <div className="desktop-competition-detail_ready">
      <div style={style}>{translate('page.new.competition.readytowin')}</div>
      {isUpdating ? <p>{ translate('page.new.competition.updating')}...</p> : <p>
        {translate('page.new.competition.dateupdatetime')}{' '}
        {new Date(updateTime).toUTCString()}
      </p>}

    </div>
  );
};
