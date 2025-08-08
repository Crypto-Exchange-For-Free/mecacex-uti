import { ListingPack } from 'modules';
import React from 'react';
import { useIntl } from 'react-intl';
interface TokenListingProps {
	pack: ListingPack;
	navigateSubmitAsset: (packId: string) => void;
}

export const TokenListing = (props: TokenListingProps) => {
	const intl = useIntl();

	return (
		<div className="card p-3 bg-dark text-white m-1">
			<div dangerouslySetInnerHTML={{ __html: props?.pack?.html }}></div>
			<div className="text-center">
				<button className="btn btn-primary text-white" onClick={() => props.navigateSubmitAsset(props?.pack?.id)}>
					<span className="text-white translatable">{intl.formatMessage({ id: 'page.listing.packs.button' })}</span>
				</button>
			</div>
		</div>
	);
};
