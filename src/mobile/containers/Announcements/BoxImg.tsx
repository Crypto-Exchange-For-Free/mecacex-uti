import { LoadingMobile } from 'mobile/components';
import * as React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'components/Link';
import Slider, { Settings } from 'react-slick';
import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';
import { EventItem, selectCurrentLanguage, selectEvents } from '../../../modules';
import { getAnnouncementTranslation } from 'helpers/getAnnouncementTransition';
import appRouter from 'routes/AppRoute';
const settings: Settings = {
	dots: true,
	infinite: true,
	arrows: false,
	speed: 500,
	slidesToShow: 1,
	slidesToScroll: 1,
	autoplay: true,
	autoplaySpeed: 2500,
	customPaging: () => <div className="mobile-home-slider_custom-paging"></div>,
};

const SlideImg: React.FC = () => {
	const eventsData = useSelector(selectEvents).payload;
	const language = useSelector(selectCurrentLanguage);

	const renderElms = (paramsEventsDat: EventItem[]) =>
		paramsEventsDat.map((event, i) => {
			const translation = getAnnouncementTranslation(language, event.translations ?? []);
			return ((
				<Link to={`${appRouter.announcementDetailURL}/${event.id}`} target="_blank" key={i}>
					<img src={event.photo_url} alt={translation?.headline ?? ''} />
				</Link>
			));
		});

	if (!eventsData.length) {
		return <LoadingMobile />;
	}

	return <div className='td-mobile-screen__box-img'>
	<Slider {...settings}>{renderElms(eventsData)}</Slider>
	</div>;
};

export const BoxImg = React.memo(SlideImg);
