import { LoadingGif } from 'components/LoadingGif';
import { ListingPack, selectCurrentLanguage, selectListingPacksData, selectListingPacksLoading } from 'modules';
import { getListingPacks } from 'modules/plugins/listing/actions/packs';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router';
import { Footer } from '../containers/Footer';
import { ListingHeader } from '../containers/Header';
import { TokenListing } from '../containers/TokenListing';

export const ListingScreen = () => {
	const history = useHistory();
	const packs: ListingPack[] = useSelector(selectListingPacksData);
	const isPacksLoading: boolean = useSelector(selectListingPacksLoading);
	const dispatch = useDispatch();
	const currentLanguage = useSelector(selectCurrentLanguage);
	const navigateSubmitAsset = (packId: string) => history.push(`/listing/submit/${packId}`);

	useEffect(() => {
		dispatch(getListingPacks({ language: currentLanguage }));
	}, []);

	if (isPacksLoading) {
		return (
			<div className="vh-100 d-flex align-items-center justify-content-center">
				<LoadingGif />
			</div>
		);
	}

	return (
		<div style={{ padding: '2rem 10%' }}>
			<div>
				<ListingHeader />
			</div>
			<div className="mt-4 d-flex align-items-stretch align-content-stretch">
				{packs.map(pack => (
					<TokenListing key={pack.id} pack={pack} navigateSubmitAsset={navigateSubmitAsset} />
				))}
			</div>
			<div>
				<Footer />
			</div>
		</div>
	);
};
