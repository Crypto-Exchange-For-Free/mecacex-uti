import React from 'react';
import classNames from 'classnames';
import CountdownComponent from 'components/CountdownComponent';
import { Button, Image } from 'antd';
import { NewCompetition } from 'modules';
import appRouter from 'routes/AppRoute';
import { useTranslate } from 'hooks/useTranslate';
import formatDateAndTime from 'helpers/formatDateAndTime';
import { Tag } from 'antd'; 
interface CompetitionItemProps {
    item: NewCompetition
    isHot?: boolean;
}

export const CompetitionItem: React.FC<CompetitionItemProps> = ({
    item,
    isHot = false,
}: CompetitionItemProps) => {
    const translate = useTranslate();
    const wrapperClassName = classNames('desktop-competition-item_wrapper', {
        'desktop-competition-item_wrapper--active': !isHot,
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
          return translate('page.new.competition.countdown.endat');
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
            <div className='desktop-competition-item'>
                <Image onClick={redirectToDetail} src={item.bannerUrl} preview={false} />
                <div className='desktop-competition-item_tag'>
                <Tag color={getTypeTagColor(item.type)}>{item.type}</Tag>
                </div>
    
                {isHot && (
                    <div className='desktop-competition-item_countdown'>
                        <span>{renderCountdownLabel()}</span>
                        {renderCountDownComponent()}
                    </div>
                )}
            </div>
            <div className='desktop-competition-item_description'>
                <p onClick={redirectToDetail}>{item.title}</p>
                <span>{item.description}</span>
                {!isHot && (
                    <div className='desktop-competition-item_countdown--active'>
                        <span>{renderCountdownLabel()}</span>
                        {renderCountDownComponent()}
                    </div>
                )}
                {!isHot && (
                    <div className='desktop-competition-item_description__button'>
                        <Button onClick={redirectToDetail}>
                            {translate('page.new.competition.viewmore')}
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
    
};
