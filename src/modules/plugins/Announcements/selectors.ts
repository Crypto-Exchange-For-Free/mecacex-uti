import { RootState } from '../../index';
export const selectCategories = (state: RootState) => state.plugins.announcements.categories.data;
export const selectAnnouncementList = (state: RootState) => state.plugins.announcements.announcements.data;
export const announcement = (state: RootState) => state.plugins.announcements.announcementItem.data;
export const selectAnnouncementListLatest = (state: RootState) => state.plugins.announcements.announcementList.data;
export const selectAnnouncementItemLoading = (state: RootState): boolean => state.plugins.announcements.announcementItem.loading;
export const selectAnnouncementsLoading = (state: RootState): boolean => state.plugins.announcements.announcementList.loading;
export const selectAnnouncementCategorys = (state: RootState) => state.plugins.announcements.newcategories.data;
export const selectAnnouncementCategorysLoading = (state: RootState) => state.plugins.announcements.newcategories.loading;
