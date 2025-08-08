import { Skeleton } from 'antd';
import { LinkCustom } from 'components/LinkCustom';
import { getAnnouncementTranslation } from 'helpers/getAnnouncementTransition';
import { get } from 'lodash';
import { EventItem, eventFetch, selectEvents } from 'modules';
import { selectCurrentLanguage } from 'modules/public/i18n/selectors';
import React, { useEffect, useRef } from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import { useDispatch, useSelector } from 'react-redux';
import Slider, { Settings } from 'react-slick';
import appRouter from 'routes/AppRoute';

const SLIDE_SHOW = 3;
const SLIDE_SCROLL = 1;
const TEXT_LIMIT = 50;
const TITLE_LIMIT = 25;
const NUMBER_ACTIVITIES = 16;

const settingSliderPhotos: Settings = {
    dots: true,
    infinite: true,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 3000,
    adaptiveHeight: true,
    slidesToShow: SLIDE_SHOW,
    slidesToScroll: SLIDE_SCROLL,
    className: 'mr-3',
};

interface ActivityProps {
    activity: EventItem;
    index: number;
}
function Activity({ activity, index }: ActivityProps) {
    const textMoving = useRef<HTMLDivElement>(null as any);
    const textMovingContainer = useRef<HTMLDivElement>(null as any);
    //text-moving-animate
    const language = useSelector(selectCurrentLanguage);
    const translation = getAnnouncementTranslation(language, activity.translations ?? []);

    useEffect(() => {
        const containerWidth = textMovingContainer.current?.offsetWidth;
        const textWidth = textMoving.current?.offsetWidth;

        if (containerWidth * 0.9 < textWidth) {
            textMoving.current.classList.add('text-moving-animate');
        }
    });

    return (
        <div className='activity-wrapper'>
            <div className='activity-photo' key={index}>
                <LinkCustom
                    to={`${appRouter.announcementDetailURL}/${activity.id}`}
                    className='slide d-block h-100'
                    target='_blank'
                >
                    <div className='overflow-hidden h-100'>
                        <LazyLoadImage
                            className='w-100 ratio ratio-1x1 object-fit-cover '
                            src={activity.photo_url}
                            placeholderSrc={activity.thumbnail_url}
                            alt={translation?.headline || ''}
                            effect='blur'
                            height={'calc(100vw /6 - 2rem)'}
                            width={'100%'}
                        />
                    </div>
                   
                </LinkCustom>
            </div>
        </div>
    );
}

export const ActivityList = React.memo(() => {
    const dispatch = useDispatch();

    // selectors
    const events = useSelector(selectEvents);
    const { loading, payload: activities } = events;

    const activitiesRender =
        activities.length > NUMBER_ACTIVITIES
            ? activities.splice(0, NUMBER_ACTIVITIES)
            : activities;

    // custom hooks

    if (loading) {
        return (
            <div className='home-activity-list'>
                {Array.from({
                    length: SLIDE_SHOW,
                }).map((_, index) => {
                    return (
                        <div key={index} className='activity-photo'>
                            <Skeleton />
                        </div>
                    );
                })}
            </div>
        );
    }

    return (
        <div className='home-activity-list'>
            <Slider {...settingSliderPhotos}>
                {loading
                    ? Array.from({
                          length: SLIDE_SHOW,
                      }).map(() => {
                          return (
                              <div className='activity-photo'>
                                  <Skeleton />
                              </div>
                          );
                      })
                    : activitiesRender
                          .filter(activity => activity?.photo_url)
                          .map((activity, index) => {
                              return <Activity activity={activity} index={index} />;
                          })}
            </Slider>
        </div>
    );
});
