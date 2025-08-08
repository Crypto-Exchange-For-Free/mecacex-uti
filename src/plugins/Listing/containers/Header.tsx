import React from 'react';
import { useIntl } from 'react-intl';

export const ListingHeader = () => {
	const intl = useIntl();

	return (
		<div>
			<h1 className="text-white">{intl.formatMessage({ id: 'page.listing.submit.header' })}</h1>
			<br />
			<div className="card bg-dark text-white p-4">
				<span className="translatable">{intl.formatMessage({ id: 'page.listing.header.description' })}</span>
			</div>
		</div>
	);
};
