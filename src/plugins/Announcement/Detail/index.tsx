import React, { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link, useHistory, useParams } from 'react-router-dom';
import { ArrowIcon } from 'assets/images/customization/ArrowIcon';
import AnnouncementCard from 'components/AnnouncementCard';
import { LoadingGif } from 'components/LoadingGif';
import { useDocumentTitle } from 'hooks/useDocumentTitle';
import { useFetchAnnouncementCategory } from 'hooks/useFetchAnnouncementCategory';
import { useFetchAnnouncementDetail } from 'hooks/useFetchAnnouncementDetail';
import { useTranslate } from 'hooks/useTranslate';
import {
    announcement,
    selectAnnouncementCategorys,
    selectAnnouncementCategorysLoading,
} from 'modules/plugins/Announcements/selectors';
import { parseTags } from 'helpers/parseTags';
import { selectCurrentLanguage } from 'modules/public/i18n/selectors';
import { getAnnouncementTranslation } from 'helpers/getAnnouncementTransition';
import TextLinearSlider from 'containers/Announcement/TextLinearSlider';
import appRouter from 'routes/AppRoute';

export const AnnouncementDetailScreen: React.FC = React.memo(() => {
    const { id } = useParams<{ id: string }>();
    const history = useHistory();

    // Fetch announcement details
    useFetchAnnouncementDetail({ id });
    const translate = useTranslate();

    const announcementDetail = useSelector(announcement);
    const category = useSelector(selectAnnouncementCategorys);
    const loadingCategory = useSelector(selectAnnouncementCategorysLoading);
    const language = useSelector(selectCurrentLanguage);

    const announcementTranslation = getAnnouncementTranslation(
        language,
        announcementDetail.translations ?? [],
    );

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!announcementDetail) {
        return <LoadingGif />;
    }

    // Update document title unconditionally
    useDocumentTitle(
        `${translate('page.body.announcements.title')} - ${
            announcementTranslation?.headline || ''
        }`,
    );

    // Fetch announcement categories unconditionally
    useFetchAnnouncementCategory({ category: announcementDetail?.category || '' });

    const renderCategory = React.useCallback(() => {
        if (loadingCategory) {
            return <LoadingGif />;
        }

        return (
            <div className='announcement-detail__sidebar__body'>
                {category.map(item => {
                    const translation = getAnnouncementTranslation(
                        language,
                        item.translations ?? [],
                    );
                    return (
                        <AnnouncementCard
                            key={item.id}
                            id={`${item.id}`}
                            headline={translation?.headline || ''}
                            publishedAt={`${item.updated_at || ''}`}
                            category={item.category}
                            tags={item.tags}
                        />
                    );
                })}
            </div>
        );
    }, [category, loadingCategory, language]);

    return (
        <div className='announcement-detail'>
            <TextLinearSlider />
            <div className='announcement-detail__layout'>
                <div className='announcement-detail__sidebar'>
                    <Link
                        to={appRouter.announcementURL}
                        className='announcement-detail__sidebar__header'
                    >
                        <div className='announcement-detail__sidebar__back'>
                            <ArrowIcon />
                        </div>
                        <span>{announcementDetail.category || 'ALL'}</span>
                    </Link>
                    {renderCategory()}
                </div>
                <div className='announcement-detail__container'>
                    <div className='announcement-detail__title'>
                        <h1 className='announcement-detail__headline'>
                            {announcementTranslation?.headline || ''}
                        </h1>
                        <div className='announcement-detail__tag'>
                            {announcementDetail.created_at && (
                                <div className='announcement-detail__tag__item'>
                                    {new Date(announcementDetail.created_at)?.toLocaleDateString()}
                                </div>
                            )}
                            {announcementDetail.tags.length > 0 &&
                                announcementDetail.tags.map((tag, index) => (
                                    <div key={index} className='announcement-detail__tag__item'>
                                        # {tag?.toUpperCase()}
                                    </div>
                                ))}
                        </div>
                    </div>
                    {announcementDetail?.photo_url && (
                        <img
                            className='announcement-detail__photo'
                            src={announcementDetail?.photo_url}
                            alt={announcementTranslation?.headline || ''}
                        />
                    )}
                    <div className='announcement-detail__description'>
                        {announcementTranslation?.description}
                    </div>
                    <div
                        className='announcement-detail__body'
                        dangerouslySetInnerHTML={{ __html: announcementTranslation?.body || '' }}
                    />
                </div>
            </div>
        </div>
    );
});
