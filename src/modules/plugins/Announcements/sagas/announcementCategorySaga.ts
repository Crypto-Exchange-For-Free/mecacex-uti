import { API, RequestOptions } from 'api';
import { getCsrfToken } from 'helpers';
import { call, put } from 'redux-saga/effects';

import {
    AnnouncementsCategoryFetch,
    fetchAnnouncementsCategoryData,
    fetchAnnouncementsData
} from '../actions';
const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'announcement', headers: { 'X-CSRF-Token': csrfToken } };
};

export function* AnnouncementCategorySaga(action: AnnouncementsCategoryFetch) {
	try {
		const { category } = action.payload;
		
		const announcements = yield call(API.get(createOptions(getCsrfToken())), `/public/article/category/${category || 'all'}`);
		yield put(fetchAnnouncementsCategoryData(announcements));
	} catch (error) {
		yield put(fetchAnnouncementsData([]));
	}
}
