import React, { useEffect } from 'react';
import banner from '../../../../../assets/images/competition/banner.png';;
import AppTabs from 'components/AppTabs';
import { fetchListCompetition, selectCompetitionList, selectCompetitionListLoading } from 'modules';
import { useDispatch, useSelector } from 'react-redux';
import { LoadingGif } from 'components';
import { sortCompetitions } from 'helpers/sortCompetitions';
import { CompetitionItem } from '../../components/CompetitionItem/CompetitionItem';
import Slider, { Settings } from 'react-slick';
import { useTranslate } from 'hooks/useTranslate';
const sliderSetting: Settings = {
    dots: true,
    infinite: true, 
    arrows: false,
    speed: 1500,
    adaptiveHeight: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true, 
    autoplaySpeed: 4000, 
};
export const MobileCompetitionListScreen = () => {
    const dispatch = useDispatch();
    const translate = useTranslate();
    const competitionList = useSelector(selectCompetitionList);
    const isLoading = useSelector(selectCompetitionListLoading);

    // Sorting the competition list and selecting the top 3 hot competitions
    const sortedList = sortCompetitions(competitionList);
    const hotList = sortedList.slice(0, 3);
    
    useEffect(() => {
        dispatch(fetchListCompetition());
    }, [dispatch]);

    // Generalized function to render the competition list by status
    const renderTabsContent = (status: 'upcoming' | 'active' | 'ended') => {
        const filteredList = sortedList.filter(item => item.status === status);
        return (
            <div className='mobile-competition-list_body__active-list'>
                {filteredList.map(item => (
                    <CompetitionItem key={item.id} item={item} />
                ))}
            </div>
        );
    };

    if (isLoading) {
        return <LoadingGif />;
    }


    return (
        <div className='mobile-competition-list'>
            <div className='mobile-competition-list_banner'>
                <img src={banner} alt='Competition Banner' />
                <div className='mobile-competition-list_banner__text-box'>
                    <h3>{translate('page.new.competition.welcome')}</h3>
                </div>
            </div>

            <div className='mobile-competition-list_body'>
            <Slider {...sliderSetting}>
                        {hotList.map(item => (
                            <CompetitionItem key={item.id} item={item} isHot={true} />
                        ))}
                    </Slider>

                <div className='mobile-competition-list_body__tabs'>
                    {/* Active, Upcoming, and Ended Tabs */}
                    <AppTabs
                        tabList={[
                            {
                                label:   translate('page.new.competition.filter.active'),
                                content: renderTabsContent('active'),
                                value: 'active',

                            },
                            {
                                label: translate('page.new.competition.filter.upcoming'),
                                content: renderTabsContent('upcoming'),
                                value: 'upcoming',
                            },
                            {
                                label: translate('page.new.competition.filter.ended'),
                                content: renderTabsContent('ended'),
                                value: 'ended',
                            },
                        ]}
                    />
                </div>
            </div>
        </div>
    );
};
