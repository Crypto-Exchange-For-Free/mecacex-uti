import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectAnnouncementListLatest } from 'modules/plugins/Announcements';
import { fetchAnnouncementList } from 'modules/plugins/Announcements';
import Slider from 'react-slick';
import flagIcon from 'mobile/assets/icons/flagIcon.svg';
import { ListIcon, SpeakIcon } from 'mobile/assets/icons';
import { useHistory } from 'react-router-dom';
import { LinkCustom } from 'mobile/components/LinkCustom';
import { Image } from 'antd';
import appRouter from 'routes/AppRoute';
import { selectCurrentLanguage } from 'modules/public/i18n/selectors';
import { getAnnouncementTranslation } from 'helpers/getAnnouncementTransition';

// tslint:disable-next-line: no-empty-interface
interface AnnouncmentProps {}

export const Announcment: React.FC<AnnouncmentProps> = ({}) => {
    const settings = {
        dots: false,
        infinite: false,
        arrows: false,
        slidesToShow: 1,
        slidesToScroll: 1,
        vertical: true,
        verticalSwiping: true,
        swipeToSlide: true,
        autoplay: true,
        autoplaySpeed: 4000,
    };
    const dispatch = useDispatch();
    const history = useHistory();
    const language = useSelector(selectCurrentLanguage);

    const announcementLatest = useSelector(selectAnnouncementListLatest);

    React.useEffect(() => {
        dispatch(fetchAnnouncementList());
    }, []);

    const redirectsToAnnouncementDetail = (id: number) => {
        history.push(`${appRouter.announcementDetailURL}/` + id);
    };

    const renderAnnouncementLatest = () => {
        return (
            <Slider {...settings}>
                {announcementLatest.map(announcement => {
                    const transition = getAnnouncementTranslation(
                        language,
                        announcement?.translations ?? [],
                    );

                    return (
                        <div
                            className='announcement__item'
                            key={announcement.id}
                            onClick={() => redirectsToAnnouncementDetail(announcement.id)}
                        >
                            {transition?.headline || ''}
                        </div>
                    );
                })}
            </Slider>
        );
    };
    return (
        <div className='td-mobile-screen-home__announcment'>
            <div className='mt-1'>
                <Image preview={false} src={flagIcon} />
            </div>
            <div className='td-mobile-screen-home__announcment__slider ml-3'>
                <div className='td-mobile-screen-home__announcment__slider__inner'>
                    {renderAnnouncementLatest()}
                </div>
            </div>
            <div>
                <LinkCustom to={appRouter.announcementURL}>
                    <ListIcon className='ml-2' />
                </LinkCustom>
            </div>
        </div>
    );
};
