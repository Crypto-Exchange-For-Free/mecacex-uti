import { useTranslate } from 'hooks/useTranslate';
import React from 'react';

export const MobileComingSoonScreen = () => {
	const translate = useTranslate();

	return (
		<div className="d-flex justify-content-center align-items-center" style={{ height: '90vh' }}>
			<div className="container-fluid coming-soon-page">
				<div className="row justify-content-center align-items-center">
					<div className="col-md-8 text-center">
						<h1 className="display-4 mb-4">{translate('page.body.coming.soon.title')}</h1>
						<p className="lead mb-0">{translate('page.body.coming.soon.subtitle')}</p>
					</div>
				</div>
			</div>
		</div>
	);
};
