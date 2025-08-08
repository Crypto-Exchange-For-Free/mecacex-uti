import React from 'react';
import { AnnouncementSidebarKey, AnnouncementSideBarsType } from '../../constants';
import { useTranslate } from 'hooks/useTranslate';
import { isAnnouncementSidebarKey } from '../../helpers';

interface AnnouncementModalProps {
    AnnouncementSideBars: AnnouncementSideBarsType;
    handleSortClick: (key: AnnouncementSidebarKey) => void;
    closeModal: () => void;
    active: boolean;
    activeTab: AnnouncementSidebarKey;
}

export const AnnouncementModal: React.FC<AnnouncementModalProps> = React.memo(
    ({ AnnouncementSideBars, handleSortClick, closeModal, active, activeTab }) => {
        const translate = useTranslate();
        return (
            <div className={`announcement-modal ${active ? 'announcement-modal--active' : ''}`}>
                <div className='announcement-modal__container'>
                    <div className='announcement-modal__header'>
                        <div className='announcement-modal__header__title'>
                            {translate('page.mobile.announcements')}
                        </div>
                    </div>
                    <div className='announcement-modal__body'>
                        {Object.entries(AnnouncementSideBars).map(([key, label]) => {
                            if (isAnnouncementSidebarKey(key)) {
                                return (
                                    <div
                                        key={key}
                                        className={`announcement-modal__item ${
                                            activeTab === key ? 'active' : ''
                                        }`}
                                        onClick={() => handleSortClick(key)}
                                    >
                                        {label}
                                    </div>
                                );
                            }
                            return null;
                        })}
                    </div>
                    <div className='announcement-modal__footer' onClick={closeModal}>
                        {translate('page.mobile.announcements.cancel')}
                    </div>
                </div>
            </div>
        );
    },
);
