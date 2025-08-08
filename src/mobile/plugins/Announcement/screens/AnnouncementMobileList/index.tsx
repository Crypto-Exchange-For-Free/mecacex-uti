import ScheduleSVG from 'assets/images/announcement/schedule.svg';
import { ArrowDropIcon } from 'assets/images/ArrowDropIcon';
import { getAnnouncementTranslation } from 'helpers/getAnnouncementTransition';
import { parseTags } from 'helpers/parseTags';
import { useFetchAnnouncements } from 'hooks/useFetchAnnouncements';
import { useFetchEvents } from 'hooks/useFetchEvent';
import { useTranslate } from 'hooks/useTranslate';
import { BoxImg } from 'mobile/containers/Announcements/BoxImg';
import { selectAnnouncementList } from 'modules/plugins/Announcements/selectors';
import { selectCurrentLanguage } from 'modules/public/i18n/selectors';
import React, { useCallback, useMemo, useState } from 'react';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import ReactPaginate from 'react-paginate';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { usePagination, useTable } from 'react-table';
import { AnnouncementModal } from './components/AnnouncementModal';
import { AnnouncementSidebarKey, AnnouncementSideBarsType, columns } from './constants';
import { isAnnouncementSidebarKey } from './helpers';
import appRouter from 'routes/AppRoute';

const LIMIT = 10;

export const AnnouncementMobileScreen: React.FC = React.memo(() => {
    useFetchAnnouncements();
    useFetchEvents();
    const translate = useTranslate();
    const languages = useSelector(selectCurrentLanguage);

    // Get announcement list from the Redux store
    const announcementList = useSelector(selectAnnouncementList);

    // Memoize the sidebar labels to avoid recalculating on every render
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

    // Memoize the default active tab to avoid recalculating on every render
    const defaultActiveTab = useMemo(() => {
        const keys = Object.keys(AnnouncementSideBars);
        return keys.find(isAnnouncementSidebarKey) || AnnouncementSidebarKey.ALL;
    }, [AnnouncementSideBars]);

    const [activeTab, setActiveTab] = useState<AnnouncementSidebarKey>(defaultActiveTab);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    // Memoize the filtered announcements based on the active tab
    const data = useMemo(() => {
        if (activeTab === AnnouncementSidebarKey.ALL) {
            return announcementList;
        }
        return announcementList.filter(item => item?.category === activeTab);
    }, [activeTab, announcementList]);

    const {
        prepareRow,
        page,
        gotoPage,
        state: { pageIndex },
    } = useTable(
        {
            columns,
            data: data,
            initialState: { pageIndex: 0, pageSize: LIMIT },
            autoResetPage: false,
        },
        usePagination,
    );

    const handlePageClick = React.useCallback(({ selected }: { selected: number }) => {
        gotoPage(selected);
    }, []);

    const handleSortClick = useCallback((key: AnnouncementSidebarKey) => {
        setActiveTab(key);
        setIsModalOpen(false);
    }, []);

    const renderBodyTable = React.useCallback(() => {
        return (
            <>
                {page.map(row => {
                    prepareRow(row);
                    const transition = getAnnouncementTranslation(
                        languages,
                        row.original?.translations ?? [],
                    );
                    const Tags = row.original.tags;
                    return (
                        <Link
                            to={`${appRouter.announcementDetailURL}/${row.original.id || ''}`}
                            className='announcement-mobile__card'
                            key={row.id}
                        >
                            <div className='announcement-mobile__card__header'>
                                <div className='announcement-mobile__card__date'>
                                    <img src={ScheduleSVG} alt='mecacex-announcement-schedule' />
                                    <span>
                                        {new Date(row.original.published_at)?.toLocaleDateString()}
                                    </span>
                                </div>
                                {row.original?.tags && (
                                    <div className='announcement-mobile__card__label'>
                                        {row.original?.category}
                                    </div>
                                )}
                            </div>
                            <div className='announcement-mobile__card__container'>
                                <span>{transition?.headline || ''}</span>
                            </div>
                            <div className='announcement-mobile__card__tag'>
                                {Tags.map((tag, index) => (
                                    <div
                                        key={index}
                                        className='announcement-mobile__card__tag__item'
                                    >
                                        # {' '}
                                        {tag.toUpperCase()}
                                    </div>
                                ))}
                            </div>
                        </Link>
                    );
                })}
            </>
        );
    }, [page, prepareRow]);

    return (
        <div className='announcement-mobile'>
            <BoxImg />
            <div className='announcement-mobile__header'>
                <h3 className='announcement-mobile__title'>
                    {translate('page.body.announcements.title')}
                </h3>
                <div className='announcement-mobile__drop' onClick={() => setIsModalOpen(true)}>
                    {AnnouncementSideBars[activeTab]}
                    <ArrowDropIcon />
                </div>
            </div>

            <div className='announcement-mobile__body'>
                {renderBodyTable()}
                {data.length > 0 && (
                    <ReactPaginate
                        previousLabel={<IoIosArrowBack />}
                        nextLabel={<IoIosArrowForward />}
                        breakLabel={'...'}
                        breakClassName={'break-me'}
                        pageCount={Math.ceil(data.length / LIMIT)}
                        marginPagesDisplayed={2}
                        pageRangeDisplayed={5}
                        onPageChange={handlePageClick}
                        containerClassName={'announcement-mobile__pagination'}
                        activeClassName={'announcement-mobile__pagination__active'}
                        pageClassName={'announcement-mobile__pagination__item'}
                        nextClassName={'announcement-mobile__pagination__item'}
                        previousClassName={'announcement-mobile__pagination__item'}
                        forcePage={pageIndex}
                    />
                )}
            </div>

            <AnnouncementModal
                AnnouncementSideBars={AnnouncementSideBars}
                handleSortClick={handleSortClick}
                closeModal={() => setIsModalOpen(false)}
                active={isModalOpen}
                activeTab={activeTab}
            />
        </div>
    );
});
