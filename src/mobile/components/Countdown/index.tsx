import React from 'react';
import Countdown, { CountdownProps } from 'react-countdown';
import bg from 'assets/images/countdown/bg-countdown.svg';
import { useTranslate } from 'hooks/useTranslate';

interface AppCountdownProps extends CountdownProps {
    className?: string;
    isAnimation?: boolean;
}

const CountdownMobile = ({ className = '', isAnimation, ...props }: AppCountdownProps) => {
   const translate = useTranslate();
    const renderer = ({ days, hours, minutes, seconds, completed }) => {
        if (completed) {
            return (
                <div>
                    <span>
                        {0}D:{0}H:{0}m:{0}s
                    </span>
                    <br />
                </div>
            );
        }
        return (
            <div>
                <span>
                    {days}D:{hours}H:{minutes}m:{seconds}s
                </span>
                <br />
            </div>
        );
    };

    const rendererAnimation = ({ days, hours, minutes, seconds, completed }) => {
        if (completed) {
            return (
                <div className='countdown-mobile'>
                    <div className='countdown-mobile-group'>
                        <div className='countdown-mobile-group-wapper'>
                            <img src={bg} alt='bg' />
                            <div className='countdown-mobile-number'>{0}</div>
                        </div>
                        <div className='countdown-mobile-label'>{translate('page.mobile.day')}</div>
                    </div>
                    <div className='countdown-mobile-group'>
                        <div className='countdown-mobile-group-wapper'>
                            <img src={bg} alt='bg' />
                            <div className='countdown-mobile-number'>{0}</div>
                        </div>
                        <div className='countdown-mobile-label'>{translate('page.mobile.hours')}</div>
                    </div>
                </div>
            );
        }
        return (
            <div className='countdown-mobile'>
                <div className='countdown-mobile-group'>
                    <div className='countdown-mobile-group-wapper'>
                        <img src={bg} alt='bg' />
                        <div className='countdown-mobile-number'>{days}</div>
                    </div>
                    <div className='countdown-mobile-label'>{translate('page.mobile.day')}</div>
                </div>
                <div className='countdown-mobile-group'>
                    <div className='countdown-mobile-group-wapper'>
                        <img src={bg} alt='bg' />
                        <div className='countdown-mobile-number'>{hours}</div>
                    </div>
                    <div className='countdown-mobile-label'>{translate('page.mobile.hours')}</div>
                </div>
                <div className='countdown-mobile-group'>
                    <div className='countdown-mobile-group-wapper'>
                        <img src={bg} alt='bg' />
                        <div className='countdown-mobile-number'>{minutes}</div>
                    </div>
                    <div className='countdown-mobile-label'>{translate('page.mobile.minutes')}</div>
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

export default React.memo(CountdownMobile);
