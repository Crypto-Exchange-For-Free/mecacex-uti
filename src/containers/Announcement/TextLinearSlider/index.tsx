import React, { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import FalgIcon from 'assets/images/home/Flag.svg';
import { getAnnouncementTranslation } from 'helpers/getAnnouncementTransition';
import { selectEvents } from 'modules';
import { selectCurrentLanguage } from 'modules/public/i18n/selectors';
import { Link, Route } from 'react-router-dom';
import appRouter from 'routes/AppRoute';

function TextLinearSlider() {
    const refContainer = useRef<HTMLDivElement>(null as any);
    const refSlider = useRef<HTMLDivElement>(null as any);
    const { payload: eventItems } = useSelector(selectEvents);
    const languages = useSelector(selectCurrentLanguage);
    const [animDuration, setAnimDuration] = useState(0);

    useEffect(() => {
        if (refSlider.current && refContainer.current) {
            setAnimDuration((refSlider.current.offsetWidth / refContainer.current.offsetWidth) * 6);
        }
    }, [refSlider, refContainer, eventItems, animDuration]);

    return eventItems?.length ? (
        <div ref={refContainer} className='text-linear-slider'>
            <img src={FalgIcon} alt='' className='text-linear-slider__icon' />
            <div
                ref={refSlider}
                className='text-linear-slider__container'
                style={{
                    animationDuration: `${animDuration}s`,
                }}
            >
                {[...eventItems, ...eventItems].map(item => {
                    const translation = getAnnouncementTranslation(
                        languages,
                        item.translations ?? [],
                    );
                    return (
                        <Link
                            key={item.id}
                            to={`${appRouter.announcementDetailURL}/${item.id}`}
                            className='text-linear-slider__item'
                        >
                            <span>
                                {translation?.headline || ''}
                            </span>
                        </Link>
                    );
                })}
            </div>
            <div className='text-linear-slider__icon' style={{ right: 0, width: 23 }}></div>
        </div>
    ) : (
        <></>
    );
}

export default React.memo(TextLinearSlider);
