import { AnnouncementSidebarKey } from '../constants';

export const isAnnouncementSidebarKey = (key: any): key is AnnouncementSidebarKey => {
    return Object.values(AnnouncementSidebarKey).includes(key);
};
