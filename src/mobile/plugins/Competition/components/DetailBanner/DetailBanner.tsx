import { Image } from 'antd';
import CountdownComponent from 'components/CountdownComponent';
import formatDateAndTime from 'helpers/formatDateAndTime';
import { useTranslate } from 'hooks/useTranslate';
import React from 'react';

interface DetailBannerProps {
  bannerUrl: string;
  competitonStatus: string;
  date: string;
  endDate: string;
}
export const DetailBanner = ({ bannerUrl, date, competitonStatus, endDate }: DetailBannerProps) => {
  const translate = useTranslate();
  const renderCountdownLabel = () => {
    if (competitonStatus === 'upcoming') {
      return translate('page.new.competition.countdown.startin');
    } else if (competitonStatus === 'active') {
      return translate('page.new.competition.countdown.endin');
    } else {
      return translate('page.new.competition.filter.ended');
    }
  };
  const renderCountDownComponent = () => {
    if (competitonStatus === 'upcoming' || competitonStatus === 'active') {
      return <CountdownComponent date={new Date(date)} />
    }
    return <span className='text-white'>{formatDateAndTime(endDate)}</span>
  }
  return (
    <>
      <div className="mobile-competition-detail_banner" >
        <Image src={bannerUrl} preview={false} />
      </div>
      <div className='mobile-competition-detail_count'>
        <p className='mobile-competition-detail_count__title'>{renderCountdownLabel()}</p>
        {renderCountDownComponent()}
      </div>
    </>
  )
};