import ArrowLeft from 'assets/images/announcement/ArrowLeft.svg';
import { LoadingGif } from 'components/LoadingGif';
import { getAnnouncementTranslation } from 'helpers/getAnnouncementTransition';
import {
    announcement,
    fetchAnnouncementDetail,
    selectAnnouncementItemLoading,
} from 'modules/plugins/Announcements';
import { selectCurrentLanguage } from 'modules/public/i18n/selectors';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useHistory, useParams } from 'react-router-dom';
import appRouter from 'routes/AppRoute';

export const AnnouncementMobileDetail: React.FC = () => {
    const dispatch = useDispatch();
    const { id } = useParams<{ id: string }>();
    const announcementDetail = useSelector(announcement);
    const isLoading = useSelector(selectAnnouncementItemLoading);
    const language = useSelector(selectCurrentLanguage);

    React.useEffect(() => {
        dispatch(
            fetchAnnouncementDetail({
                id,
            }),
        );
    }, [id]);

    const Tags: string[] = announcementDetail?.tags;

    const transition = getAnnouncementTranslation(language, announcementDetail?.translations ?? []);

    return (
        <div className='td-mobile__announcement__detail'>
            <div className='container'>
                {isLoading ? (
                    <LoadingGif />
                ) : (
                    <div className='td-mobile__announcement__article'>
                        <Link
                            to={appRouter.announcementURL}
                            className='td-mobile__announcement__article__header'
                        >
                            <img src={ArrowLeft} alt='mecacex-arrow-left' />
                            <h2 className='td-mobile__announcement__article__heading'>
                                {transition?.headline || ''}
                            </h2>
                        </Link>
                        <div></div>
                        <div className='td-mobile__announcement__article__tag'>
                            <div className='td-mobile__announcement__article__tag__item'>
                                {new Date(announcementDetail.created_at).toLocaleString()}
                            </div>
                            {Tags.length > 0 &&
                                Tags.map((tag, index) => (
                                    <div
                                        key={index}
                                        className='td-mobile__announcement__article__tag__item'
                                    >
                                         # {' '}
                                        {tag?.toUpperCase()}
                                    </div>
                                ))}
                        </div>

                        <p className='td-mobile__announcement__article__desc'>
                            {transition?.description || ''}
                        </p>
                        <div
                            className='td-mobile__announcement__article__body'
                            dangerouslySetInnerHTML={{
                                __html: transition?.body || '',
                            }}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};
