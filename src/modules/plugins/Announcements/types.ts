import { CommonState } from '../../../modules/types';

export interface Announcements {
    id: number;
    state: boolean;
    priority: number;
    photo_url: string;
    thumbnail_url?: string;
    tags: string[];
    category: string;
    show_banner: boolean;
    created_at: string;
    updated_at: string;
    translations?: IArticleTranslation[];
}

export interface IArticleTranslation {
    id: number;
    language: string;
    headline: string;
    description: string;
    body: string;
}

export interface AnnouncementsState extends CommonState {
    data: Announcements[];
    loading: boolean;
}

export interface AnnouncementCategory extends AnnouncementsState {}

export interface Category {
    category: string;
}
export interface CategoryState extends CommonState {
    data: Category;
    loading: boolean;
}

export interface AnnouncementItem extends Announcements {}

export interface AnnouncementDetailId {
    id: string;
}
export interface AnnouncementDetailState extends CommonState {
    data: AnnouncementItem;
    loading: boolean;
}

export interface Categories {
    name: string;
}
export interface CategoriesState extends CommonState {
    data: Categories[];
    loading: boolean;
}

export interface AnnouncementList extends Announcements {}

export interface AnnouncementListState extends CommonState {
    data: AnnouncementList[];
    loading: boolean;
}
