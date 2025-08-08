import React, { useCallback } from 'react';
import { Link } from 'react-router-dom';
import ScheduleSVG from 'assets/images/announcement/schedule.svg';
import appRouter from 'routes/AppRoute';

interface AnnouncementCardProps {
    id: string;
    headline: string;
    publishedAt: string;
    category?: string;
    tags: string[];
}

const AnnouncementCard: React.FC<AnnouncementCardProps> = React.memo(
    ({ id, headline, publishedAt, category, tags }) => {
        const formattedDate = useCallback(() => {
            return new Date(publishedAt).toLocaleDateString();
        }, [publishedAt]);

        return (
            <Link
                to={`${appRouter.announcementDetailURL}/${id}`}
                className='announcement__card'
                key={id}
            >
                <div className='announcement__card__header'>
                    <div className='announcement__card__date'>
                        <img src={ScheduleSVG} alt='mecacex-announcement-schedule' />
                        <span>{formattedDate()}</span>
                    </div>
                    {category && <div className='announcement__card__label'>{category}</div>}
                </div>
                <div className='announcement__card__container'>
                    <span>{headline}</span>
                </div>
                <div className='announcement__card__footer'>
                    {tags?.map((tag, index) => (
                        <div key={index} className='announcement__card__label--active'>
                            # {tag.toUpperCase()}
                        </div>
                    ))}
                </div>
            </Link>
        );
    },
);

export default AnnouncementCard;
