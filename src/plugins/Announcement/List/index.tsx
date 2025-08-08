import React, { useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useHistory, useLocation } from 'react-router-dom';
import { AnnouncementCollections } from 'containers/Announcement/Collections';
import { useFetchAnnouncements } from 'hooks/useFetchAnnouncements';
import { useTranslate } from 'hooks/useTranslate';
import { selectAnnouncementList } from 'modules/plugins/Announcements/selectors';
import { AnnouncementSidebarKey, AnnouncementSideBarsType, columns } from './constants';
import TextLinearSlider from 'containers/Announcement/TextLinearSlider';
import { useFetchEvents } from 'hooks/useFetchEvent';
import { ActivityList } from 'containers/Announcement/ActivityList';

const LIMIT = 10;

// Type guard to ensure the key is of type AnnouncementSidebarKey
const isAnnouncementSidebarKey = (key: any): key is AnnouncementSidebarKey => {
    return Object.values(AnnouncementSidebarKey).includes(key);
};

export const AnnouncementScreen: React.FC = React.memo(() => {
    // hooks
    useFetchAnnouncements();
    useFetchEvents();
    const location = useLocation();
    const history = useHistory();
    const queryParams = new URLSearchParams(location.search);
    const translate = useTranslate();

    // data
    const announcementList = useSelector(selectAnnouncementList);
    const AnnouncementSideBars: AnnouncementSideBarsType = useMemo(
        () => ({
            [AnnouncementSidebarKey.ALL]: translate('page.body.announcements.sidebar.all'),
            [AnnouncementSidebarKey.NEW_LISTINGS]: translate(
                'page.body.announcements.sidebar.new_listings',
            ),
            [AnnouncementSidebarKey.EVENT_NEWS]: translate(
                'page.body.announcements.sidebar.event_news',
            ),
            [AnnouncementSidebarKey.MAINTENANCE_NEWS]: translate(
                'page.body.announcements.sidebar.maintenance_news',
            ),
            [AnnouncementSidebarKey.DELISTINGS]: translate(
                'page.body.announcements.sidebar.delistings',
            ),
        }),
        [],
    );

    // state
    const [activeTab, setActiveTab] = useState<AnnouncementSidebarKey>(
        Object.keys(AnnouncementSideBars).find(isAnnouncementSidebarKey) ||
            AnnouncementSidebarKey.ALL,
    );

    // functions
    const data = useMemo(() => {
        const filterAnnouncements = (key: AnnouncementSidebarKey) => {
            if (key === AnnouncementSidebarKey.ALL) {
                return announcementList;
            }
            return announcementList.filter(item => item.category === key);
        };

        return filterAnnouncements(activeTab);
    }, [activeTab, announcementList]);

    const handleBack = useCallback(() => {
        queryParams.delete('id');
        history.replace({ search: queryParams.toString() });
    }, [history, queryParams]);

    const handleTabClick = useCallback(
        (key: string) => {
            if (isAnnouncementSidebarKey(key)) {
                setActiveTab(key);
                handleBack();
            }
        },
        [handleBack],
    );

    return (
        <div className='announcement'>
            <h3 className='announcement__title'>{translate('page.body.announcements.title')}</h3>
            <p className='announcement__description'>
                {translate('page.body.announcements.description')}
            </p>
            <TextLinearSlider />
            <div className='announcement__body'>
                <div className='announcement__sideBar'>
                    {Object.entries(AnnouncementSideBars).map(([key, label]) => (
                        <div
                            key={key}
                            className={`announcement__sideBar__item ${
                                activeTab === key ? 'active' : ''
                            }`}
                            onClick={() => handleTabClick(key)}
                        >
                            {label}
                        </div>
                    ))}
                </div>
                <div className='announcement__container'>
                    <AnnouncementCollections
                        columns={columns}
                        data={data}
                        limit={LIMIT}
                        activeTab={activeTab}
                    />
                </div>
            </div>
        </div>
    );
});
