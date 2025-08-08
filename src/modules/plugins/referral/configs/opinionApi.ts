import { RequestOptions } from 'api';

export const createOptionReferral = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'referral', headers: { 'X-CSRF-Token': csrfToken } };
};
