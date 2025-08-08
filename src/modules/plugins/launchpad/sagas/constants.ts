import { RequestOptions } from 'api';

export const createOptionLaunchpad = (csrfToken?: string): RequestOptions => {
    return { apiVersion: 'presale', headers: { 'X-CSRF-Token': csrfToken } };
};
