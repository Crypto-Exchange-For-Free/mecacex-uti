import React from 'react';
import classNames from 'classnames';
import CountdownComponent from 'components/CountdownComponent';
import { Button, Image, Tag } from 'antd';
import { NewCompetition } from 'modules';
import appRouter from 'routes/AppRoute';
import { useTranslate } from 'hooks/useTranslate';
import formatDateAndTime from 'helpers/formatDateAndTime';
interface CompetitionItemProps {
    item: NewCompetition
    isHot?: boolean;
}

export const CompetitionItem: React.FC<CompetitionItemProps> = ({
    item,
    isHot = false,
}: CompetitionItemProps) => {
    const translate = useTranslate();
    const wrapperClassName = classNames('mobile-competition-item_wrapper', {
        'mobile-competition-item_wrapper--active': !isHot,
    });
    const redirectToDetail = ()=> {
       appRouter.redirectTo(`/competitions/detail/${item.id}`)
    }
    const competitonStatus = item.status;
    const countdownDate = competitonStatus  == "upcoming" ? item.startDate : item.endDate;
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
            return <CountdownComponent date={new Date(countdownDate)} />
        }
        return <span>{formatDateAndTime(item.endDate)}</span>

    }
    const getTypeTagColor = (type: string) => {
        switch (type.toLowerCase()) {
          case 'trade':
            return 'geekblue';
          case 'deposit':
            return 'gold';
          default:
            return 'default'; 
        }
      };
    return (
        <div className={wrapperClassName}>
            <div className='mobile-competition-item'>
                <Image onClick={redirectToDetail} preview={false} src={item.bannerUrl}/>
                <div className='desktop-competition-item_tag'>
                <Tag color={getTypeTagColor(item.type)}>{item.type}</Tag>
                </div>
                {isHot && (
                    <div className='mobile-competition-item_countdown'>
                        <span className='text-white'>{renderCountdownLabel()}</span>
                        {renderCountDownComponent()}
                    </div>
                )}
            </div>
            <div className='mobile-competition-item_description'>
                <p onClick={redirectToDetail} >{item.title}</p>
                <span>
                    { !isHot && item.description}
                </span>
                {!isHot && (
                    <div className='mobile-competition-item_countdown--active'>
                        <span>{renderCountdownLabel()}</span>
                        {renderCountDownComponent()}
                    </div>
                )}
                {!isHot && (
                    <div className='mobile-competition-item_description__button'>
                        <Button onClick={redirectToDetail}>{translate('page.new.competition.viewmore')}</Button>
                    </div>
                )}
            </div>
        </div>
    );
};
