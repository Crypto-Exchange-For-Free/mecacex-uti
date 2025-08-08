import classnames from 'classnames';
import { HomeIcon, MarketIcon, SwapIcon, TradeIcon, WalletIcon } from 'mobile/assets/icons';
import { selectCurrentMarket } from 'modules';
import React from 'react';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { Link } from 'components/Link';
import { useIntl } from 'react-intl';
import { AnnouncementIcon } from 'mobile/assets/icons/BottomNavbar/AnnouncementIcon';
import appRouter from 'routes/AppRoute';
import { PreSaleIcon } from 'containers/Header/icons/PreSaleIcon';

const DEFAULT_CLASSNAME = 'bottom-nav__item';

const handleGetActiveItemClass = (currentRoute: string, targetRoute: string, absolute?: boolean) => {
	return classnames(DEFAULT_CLASSNAME, {
		[`${DEFAULT_CLASSNAME}--active`]: absolute
			? currentRoute === targetRoute
			: currentRoute
					.split('/')
					.map(a => `/${a}`)
					.includes(targetRoute),
	});
};

export const BottomNavbar: React.FC = () => {
	const { pathname } = useLocation();
	const intl = useIntl();

	const market = useSelector(selectCurrentMarket);

	return (
		<nav className="bottom-nav">
			<ul>
				<Link to="/" className={handleGetActiveItemClass(pathname, '/', true)}>
					<HomeIcon
						className="bottom-nav__item__icon"
						active={handleGetActiveItemClass(pathname, '/', true) !== DEFAULT_CLASSNAME}
					/>
					<span className="bottom-nav__item__text">
						{intl.formatMessage({ id: 'bottom.nav.mobile.home.link.text' })}
					</span>
				</Link>
				<Link to="/markets" className={handleGetActiveItemClass(pathname, '/markets')}>
					<MarketIcon
						className="bottom-nav__item__icon"
						active={handleGetActiveItemClass(pathname, '/markets') !== DEFAULT_CLASSNAME}
					/>
					<span className="bottom-nav__item__text">
						{intl.formatMessage({ id: 'bottom.nav.mobile.market.link.text' })}
					</span>
				</Link>
				{/* <Link to="/invest-pool" className={handleGetActiveItemClass(pathname, '/invest-pool')}>
					<MarketIcon
						className="bottom-nav__item__icon"
						active={handleGetActiveItemClass(pathname, '/invest-pool') !== DEFAULT_CLASSNAME}
					/>
					<span className="bottom-nav__item__text">
						{intl.formatMessage({ id: 'bottom.nav.mobile.earn.link.text' })}
					</span>
				</Link> */}
				<Link
					to={market ? `/trading/${market.id}` : '/market'}
					className={classnames('bottom-nav__item--middle', handleGetActiveItemClass(pathname, '/market'))}
				>
					<TradeIcon
						className="bottom-nav__item__icon bottom-nav__item--middle__icon"
						active={handleGetActiveItemClass(pathname, '/trading') !== DEFAULT_CLASSNAME}
					/>
					<span className="bottom-nav__item__text">
						{intl.formatMessage({ id: 'bottom.nav.mobile.trade.link.text' })}
					</span>
				</Link>
				{/* <Link to={appRouter.announcementURL} className={handleGetActiveItemClass(pathname, '/announcements')}>
					<AnnouncementIcon
						className="bottom-nav__item__icon"
						active={handleGetActiveItemClass(pathname, '/announcements') !== DEFAULT_CLASSNAME}
					/>
					<span className="bottom-nav__item__text">
						{intl.formatMessage({ id: 'page.title.announcement' })}
					</span>
				</Link> */}
				<Link to={appRouter.preSaleUrl} className={handleGetActiveItemClass(pathname, '/presale')}>
					<PreSaleIcon
						className="bottom-nav__item__icon"
						active={handleGetActiveItemClass(pathname, '/presale') !== DEFAULT_CLASSNAME}
					/>
					<span className="bottom-nav__item__text">
						{intl.formatMessage({ id: 'page.title.presale' })}
					</span>
				</Link>
				{/* <Link to="/ieo/detail/2" className={handleGetActiveItemClass(pathname, '/ieo/detail/1')}>
					<SwapIcon
						className="bottom-nav__item__icon"
						active={handleGetActiveItemClass(pathname, '/ieo/detail/1') !== DEFAULT_CLASSNAME}
					/>
					<span className="bottom-nav__item__text">
						{intl.formatMessage({ id: 'bottom.nav.mobile.sale.link.text' })}
					</span>
				</Link> */}
				<Link to="/wallets" className={handleGetActiveItemClass(pathname, '/wallets')}>
					<WalletIcon
						className="bottom-nav__item__icon"
						active={handleGetActiveItemClass(pathname, '/wallets') !== DEFAULT_CLASSNAME}
					/>
					<span className="bottom-nav__item__text">
						{intl.formatMessage({ id: 'bottom.nav.mobile.wallet.link.text' })}
					</span>
				</Link>
			</ul>
		</nav>
	);
};
