import omit from 'lodash/omit';
import { walletsFetch, beneficiariesFetch, marketsTickersFetch, selectUserLoggedIn } from 'modules';
import { rangerConnectFetch } from 'modules/public/ranger';
import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { WalletFundingList } from './containers';
import { EstimateValue } from './containers/EstimateSpotValue';
// import { WalletSideBar } from './containers/WalletSideBar';
import { WalletTradingList } from './containers/WalletTradingList';
import { IWalletContext } from './types/sidebar';
import { useAllChildCurrenciesFetch } from 'hooks/useAllChildCurrenciesFetch';
import { useCurrenciesFetch } from 'hooks/useCurrenciesFetch';
import { setDocumentTitle } from 'helpers';
import { useTranslate } from 'hooks/useTranslate';

export const WalletScreen = () => {
	const translate = useTranslate();
	// state
	const keyStorage = 'currentTab';
	const currentTab = (localStorage.getItem(keyStorage) as IWalletContext['currentTabSidebar']) || '';
	
	const [modeState, setModeState] = React.useState<IWalletContext>({
		currentTabHeader: 'coin',
		currentTabSidebar: currentTab || 'spot',
	});
	const dispatch = useDispatch();
	const isLoggedIn = useSelector(selectUserLoggedIn);

	setDocumentTitle(translate( 'page.header.navbar.assets'));
	//hooks
	useCurrenciesFetch();
	useAllChildCurrenciesFetch();

	// side effect
	React.useEffect(() => {
		dispatch(walletsFetch());
		dispatch(beneficiariesFetch());
		dispatch(marketsTickersFetch());
		dispatch(
			rangerConnectFetch({
				withAuth: isLoggedIn,
			}),
		);
	}, []);

	React.useEffect(() => {
		localStorage.setItem(keyStorage, modeState.currentTabSidebar);
	}, [modeState.currentTabSidebar]);

	const handleChange = useCallback((newMode: Partial<IWalletContext>) => {
		setModeState({ ...modeState, ...omit(newMode) });
	}, []);

	const renderContent = useCallback(() => {
		switch (modeState.currentTabSidebar) {
			case 'spot':
				return (
					<section className="desktop-wallet-screen-main">
						<div className="desktop-wallet-screen-main__content">
							<div className="desktop-wallet-screen-main__content__container">
								<EstimateValue />
								<WalletTradingList />
							</div>
						</div>
					</section>
				);
			case 'funding':
				return <WalletFundingList />;
			default:
				return null;
		}
	}, [modeState.currentTabSidebar]);

	return (
		<div className="desktop-wallet-screen">
			{renderContent()}
		</div>
	);
};
