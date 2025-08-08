import React from 'react';
import Countdown, { CountdownProps } from 'react-countdown';
import bg from 'assets/images/countdown/bg-countdown.svg';
import { useTranslate } from 'hooks/useTranslate';

interface AppCountdownProps extends CountdownProps {
    className?: string;
    isAnimation?: boolean;
}

const CountdownComponent = ({ className = '', isAnimation, ...props }: AppCountdownProps) => {
    const translate = useTranslate();
    const renderer = ({ days, hours, minutes, seconds, completed }) => {
        if (completed) {
            return (
                <div>
                    <span className='content'>{0}</span><span className='unit'>D</span>
                    <span className='content'>{0}</span><span className='unit'>H</span>
                    <span className='content'>{0}</span><span className='unit'>M</span>
                    <span className='content'>{0}</span><span className='unit'>S</span>
                </div>
            );
        }
        return (
            <div>
                <span className='content'>{days}</span><span className='unit'>D</span>
                <span className='content'>{hours}</span><span className='unit'>H</span>
                <span className='content'>{minutes}</span><span className='unit'>M</span>
                <span className='content'>{seconds}</span> <span className='unit'>S</span>
            </div>
        );
    };
    

    const rendererAnimation = ({ days, hours, minutes, seconds, completed }) => {
        if (completed) {
            return (
                <div className='countdown'>
                    <div className='countdown-group'>
                        <div className='countdown-group-wapper'>
                            <img src={bg} alt='bg' />
                            <div className='countdown-number'>{0}</div>
                        </div>
                        <div className='countdown-label'>{translate('page.vote.body.news.countdown.days')}</div>
                    </div>
                    <div className='countdown-group'>
                        <div className='countdown-group-wapper'>
                            <img src={bg} alt='bg' />
                            <div className='countdown-number'>{0}</div>
                        </div>
                        <div className='countdown-label'>{translate('page.vote.body.news.countdown.hours')}</div>
                    </div>
                </div>
            );
        }
        return (
            <div className='countdown'>
                <div className='countdown-group'>
                    <div className='countdown-group-wapper'>
                        <img src={bg} alt='bg' />
                        <div className='countdown-number'>{days}</div>
                    </div>
                    <div className='countdown-label'>{translate('page.vote.body.news.countdown.days')}</div>
                </div>
                <div className='countdown-group'>
                    <div className='countdown-group-wapper'>
                        <img src={bg} alt='bg' />
                        <div className='countdown-number'>{hours}</div>
                    </div>
                    <div className='countdown-label'>{translate('page.vote.body.news.countdown.hours')}</div>
                </div>
                <div className='countdown-group'>
                    <div className='countdown-group-wapper'>
                        <img src={bg} alt='bg' />
                        <div className='countdown-number'>{minutes}</div>
                    </div>
                    <div className='countdown-label'>{translate('page.vote.body.news.countdown.minutes')}</div>
                </div>
            </div>
        );
    };

    const renderCountdown = isAnimation ? rendererAnimation : renderer;

    return (
        <span className={`countdown-component ${className}`}>
            <Countdown renderer={renderCountdown} {...props} />
        </span>
    );
};

export default React.memo(CountdownComponent);
