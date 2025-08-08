import classNames from 'classnames';
import capitalize from 'lodash/capitalize';
import React from 'react';
import { AiOutlineMenu, AiOutlineMenuFold } from 'react-icons/ai';
import { BsCalendarFill, BsWallet } from 'react-icons/bs';
import { WalletContext } from 'screens/WalletScreen/context/WalletContext';
import { TSidebar } from 'screens/WalletScreen/types/sidebar';
// import spotIcon from '../../assets/spot.svg';
import { useHistory } from 'react-router';
// BsWallet,
export const WalletSideBar = () => {
	const history = useHistory();

	const { currentTabSidebar: currentTab, handleChange } = React.useContext(WalletContext);
	const [openSideBar, setOpenSideBar] = React.useState(false);

	const sideBarClassName = classNames('wallet-container-sidebar', {
		'wallet-container-sidebar--active': openSideBar,
	});

	const TabItemClassName = (isActive: Boolean): string => {
		return classNames('wallet-container-sidebar-list__item', {
			[`wallet-container-sidebar-list__item--active`]: isActive,
		});
	};
	const TAB_LIST: Array<{
		tabUrl?: string;
		tabName?: TSidebar;
		icon?: JSX.Element;
		tabLabel?: string;
	}> = [
		{
			tabName: 'spot',
			tabLabel: 'assets',
		},
		{
			tabLabel: 'deposit',
			tabUrl: '/wallets/deposit/coin/BTC',
		},
		{
			tabLabel: 'withdraw',
			tabUrl: '/wallets/withdraw/coin/BTC',
		},
	];
	return (
		<div className={sideBarClassName}>
			{/* <div className="wallet-container-sidebar-menu" onClick={() => setOpenSideBar(!openSideBar)}>
				<div className="wallet-container-sidebar-menu__icon">
					{openSideBar ? <AiOutlineMenu color="var(--main-color)" /> : <AiOutlineMenuFold color="var(--main-color)" />}
				</div>
			</div> */}
			<div className="wallet-container-sidebar__header">
				{/* <img src={spotIcon} alt="image" className="wallet-container-sidebar__header__icon" /> */}
				<div className="wallet-container-sidebar__header__content">Spot</div>
			</div>
			<div className="wallet-container-sidebar-list">
				{TAB_LIST.map(tab => (
					<div
						key={tab.tabName}
						className={TabItemClassName(tab.tabName === currentTab)}
						onClick={() => history.push({ pathname: tab.tabUrl })}
					>
						{/* {tab.icon}  */}
						{!openSideBar && capitalize(tab.tabLabel)}
					</div>
				))}
			</div>
		</div>
	);
};
