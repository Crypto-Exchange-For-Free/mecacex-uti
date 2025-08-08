import { RequestOptions } from 'api';

export const createOptionPopup = (csrfToken?: string): RequestOptions => {
    return { apiVersion: 'popup', headers: { 'X-CSRF-Token': csrfToken } };
};
