import React, { useEffect } from 'react';
import ReactPaginate from 'react-paginate';
import { Link } from 'react-router-dom';
import { usePagination, useTable } from 'react-table';
import { Announcements } from 'modules/plugins/Announcements/types';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import AnnouncementCard from 'components/AnnouncementCard';
import { useSelector } from 'react-redux';
import { selectCurrentLanguage } from 'modules/public/i18n/selectors';
import { getAnnouncementTranslation } from 'helpers/getAnnouncementTransition';

interface AnnouncementCollectionsProps {
    columns: Array<any>;
    data: Announcements[];
    limit: number;
    activeTab: string;
}

export const AnnouncementCollections: React.FC<AnnouncementCollectionsProps> = React.memo(
    ({ columns, data, limit, activeTab }) => {
        const language = useSelector(selectCurrentLanguage);
        const {
            prepareRow,
            page,
            gotoPage,
            state: { pageIndex },
        } = useTable(
            {
                columns,
                data: data,
                initialState: { pageIndex: 0, pageSize: limit },
                autoResetPage: false,
            },
            usePagination,
        );
        const handlePageClick = React.useCallback(
            ({ selected }: { selected: number }) => {
                gotoPage(selected);
            },
            [gotoPage],
        );

        // reset page index when tab changes
        useEffect(() => {
            gotoPage(0);
        }, [activeTab]);

        const renderBodyTable = React.useCallback(() => {
            return (
                <>
                    {page.map(row => {
                        prepareRow(row);
                        
                        const translation = getAnnouncementTranslation(language, row.original.translations ?? []);

                        return (
                            <AnnouncementCard
                                key={row.original.id}
                                id={row.original.id}
                                headline={translation?.headline || ''}
                                publishedAt={row.original.updated_at}
                                category={row.original.category}
                                tags={row.original.tags}
                            />
                        );
                    })}
                </>
            );
        }, [page, prepareRow]);

        return (
            <>
                <div className='announcement__list'>{renderBodyTable()}</div>
                <div className='announcement__footer'>
                    {data.length > 0 && (
                        <ReactPaginate
                            previousLabel={<IoIosArrowBack />}
                            nextLabel={<IoIosArrowForward />}
                            breakLabel={'...'}
                            breakClassName={'break-me'}
                            pageCount={Math.ceil(data.length / limit)}
                            marginPagesDisplayed={2}
                            pageRangeDisplayed={5}
                            onPageChange={handlePageClick}
                            containerClassName={'announcement__pagination'}
                            activeClassName={'announcement__pagination__active'}
                            pageClassName={'announcement__pagination__item'}
                            nextClassName={'announcement__pagination__item'}
                            previousClassName={'announcement__pagination__item'}
                            forcePage={pageIndex}
                        />
                    )}
                </div>
            </>
        );
    },
);
