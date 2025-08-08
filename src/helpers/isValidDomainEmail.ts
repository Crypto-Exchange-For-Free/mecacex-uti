import { DOMAINS_MAIL_INVALID } from 'constants/mail';

export const isValidDomainEmail = (email: string): boolean => {
	if(!email) return true;
    const escapedDomains = DOMAINS_MAIL_INVALID.map(domain => domain.replace(/[@.]/g, '\\$&'));
    const regexPattern = `^(?!.*(${escapedDomains.join('|')})).+$`;
    const regex = new RegExp(regexPattern);
	return regex.test(email);
};
