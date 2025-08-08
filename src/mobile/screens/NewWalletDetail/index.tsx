// import { calcWalletsData } from 'helpers';
import { Link } from 'components/Link';
import { formatNumber } from 'helpers/formatNumber';
import {
	useAllChildCurrenciesFetch,
	useConvertToUSD,
	useDocumentTitle,
	useMarketsFetch,
	useMarketsTickersFetch,
	// useRangerConnectFetch,
	useWalletsFetch,
} from 'hooks';
import useFetchChildCurrency from 'hooks/useFetchChildCurrency';
import { useTranslate } from 'hooks/useTranslate';
import { GoBackIcon } from 'mobile/assets/icons';
import { selectChildCurrencies, selectCurrecyIdWalletsObj, selectMarkets, selectMarketTickers, setCurrentMarket } from 'modules';
import React, { FC, useEffect, useMemo, useState } from 'react';
import { useIntl } from 'react-intl';
import { useSelector } from 'react-redux';
import { useHistory, useParams } from 'react-router';
import appRouter from 'routes/AppRoute';

export const NewWalletDetail: FC = () => {
	const intl = useIntl();
	const translate = useTranslate();
    const marketTickers = useSelector(selectMarketTickers);

	useDocumentTitle(intl.formatMessage({ id: 'page.mobile.wallets.title' }));

	// hooks
	useWalletsFetch();
	useAllChildCurrenciesFetch();
	useMarketsFetch();
	useMarketsTickersFetch();
	// useRangerConnectFetch();

	const { currency } = useParams<{ currency: string }>();
	const history = useHistory();
	const markets = useSelector(selectMarkets);
	const [listMarket, setListMarket] = useState(markets);

	useFetchChildCurrency(currency);

	React.useEffect(() => {
		if (markets.length > 0) {
			const showFoward = markets.filter(_market => _market.base_unit.toLowerCase().includes(currency));
			setListMarket(showFoward.length ? showFoward : markets.slice(0, 5));
		}
	}, [markets]);

	const walletObj = useSelector(selectCurrecyIdWalletsObj);
	const childCurrencies = useSelector(selectChildCurrencies);
	const currencyWallets = useMemo(
		() =>
			childCurrencies.map(childCurrency => ({
				...childCurrency,
				balance: walletObj[childCurrency.id]?.balance || 0,
				locked: walletObj[childCurrency.id]?.locked || 0,
			})),
		[walletObj, childCurrencies],
	);
	const totalBalance = useMemo(() => currencyWallets.reduce((x, y) => x + Number(y.balance), 0), [currencyWallets]);
	const totalLocked = useMemo(() => currencyWallets.reduce((x, y) => x + Number(y.locked), 0), [currencyWallets]);
	const wallet = useMemo(() => walletObj[currency] || null, [walletObj, currency]);

	useEffect(() => {
		if (!wallet) {
			history.goBack();
		}
	}, [wallet]);

	const redirectToTrading = paramMarket => {
		appRouter.redirectToTrading(paramMarket);
	};

	return (
		<div className="td-mobile-wallet-detail">
			<div className="td-mobile-wallet-detail__header">
				<span  onClick={() => history.goBack()} >
					<GoBackIcon className="td-mobile-wallet-detail__header__goback"/>
				</span>
				<h3 className="td-mobile-wallet-detail__header__title">
					{translate('page.mobile.wallets.detail.title')}
				</h3>
				<Link className="td-mobile-wallet-detail__header__history" to={`/wallets/history`}>
					<svg width="20" height="22" viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg">
						<g clip-path="url(#clip0_5898_15832)">
						<path d="M13.9446 0C14.2742 0.0704688 14.6078 0.126042 14.9292 0.214844C16.0479 0.521527 17.0483 1.15224 17.8018 2.02588C18.5552 2.89953 19.0272 3.97614 19.1571 5.11729C19.5162 8.19958 17.3264 11.0275 14.2342 11.4767C13.1691 11.6314 12.4261 11.5489 11.1716 11.1329C10.9735 11.4887 10.6393 11.558 10.2536 11.5563C8.26994 11.5489 6.28629 11.5523 4.30206 11.5563C3.9841 11.5563 3.71768 11.4641 3.54567 11.1845C3.47858 11.0777 3.43992 10.9558 3.43331 10.8302C3.4267 10.7046 3.45235 10.5794 3.50786 10.4662C3.56337 10.3531 3.64693 10.2557 3.75077 10.1831C3.8546 10.1106 3.97532 10.0652 4.10167 10.0513C4.19519 10.042 4.28917 10.0382 4.38314 10.0398H9.40048C9.32982 9.96073 9.29333 9.9149 9.25105 9.87365C8.75841 9.39718 8.35886 8.83491 8.07244 8.21505C8.01047 8.07927 7.93634 8.03 7.78286 8.03115C6.59557 8.03802 5.40827 8.03802 4.22098 8.03115C4.0492 8.03686 3.88058 7.98454 3.74289 7.8828C3.60519 7.78106 3.50662 7.63596 3.46343 7.47141C3.37308 7.16318 3.48775 6.80911 3.77965 6.65328C3.95241 6.56842 4.14277 6.52449 4.33565 6.52495C5.32777 6.51292 6.3193 6.51922 7.31142 6.51922H7.50718C7.5344 5.8575 7.56046 5.225 7.58652 4.57703H1.53422V20.4801H13.1645V20.236C13.1645 18.589 13.1645 16.9421 13.1645 15.2952C13.1592 15.1326 13.2082 14.9729 13.3039 14.8407C13.3996 14.7084 13.5366 14.611 13.6939 14.5635C13.8417 14.5112 14.0028 14.5082 14.1526 14.555C14.3023 14.6018 14.4325 14.6957 14.5232 14.8225C14.6147 14.9495 14.6681 15.0994 14.6773 15.2551C14.6865 17.0666 14.6865 18.8784 14.6773 20.6903C14.6744 21.2208 14.2846 21.7176 13.7634 21.9118C13.6915 21.9381 13.622 21.9691 13.5514 22H1.1288C1.11374 21.9868 1.101 21.9668 1.08304 21.9605C0.338813 21.7135 0 21.2489 0 20.4726V4.56214C0 3.6363 0.593647 3.05307 1.53422 3.05307C3.69065 3.05307 5.84709 3.05403 8.00352 3.05594C8.06609 3.06178 8.12895 3.04842 8.18357 3.01767C8.23818 2.98691 8.28189 2.94026 8.30875 2.88406C9.15781 1.48099 10.377 0.558594 11.9888 0.162708C12.261 0.09625 12.539 0.0538542 12.8147 0H13.9446ZM13.3655 10.0301C15.7435 10.0238 17.6751 8.11823 17.6774 5.775C17.6797 3.43177 15.7244 1.49875 13.3521 1.50333C10.9799 1.50792 9.04545 3.42661 9.04139 5.76583C9.04023 8.11594 10.988 10.0364 13.3684 10.0301H13.3655Z" fill="white"/>
						<path d="M7.34155 15.0248C6.32839 15.0248 5.31562 15.0248 4.30323 15.0248C4.02291 15.0248 3.77271 14.956 3.59665 14.7217C3.41305 14.4771 3.3783 14.213 3.5144 13.9357C3.6592 13.6418 3.91056 13.5077 4.23199 13.5043C4.76714 13.498 5.3023 13.5043 5.83745 13.5043C7.36336 13.5043 8.88966 13.5043 10.4164 13.5043C10.9214 13.5043 11.2619 13.8325 11.2492 14.2926C11.2446 14.4585 11.1836 14.618 11.0761 14.7455C10.9686 14.8729 10.8209 14.9608 10.6567 14.995C10.5502 15.0151 10.4419 15.0247 10.3335 15.0236C9.33697 15.0259 8.33965 15.0263 7.34155 15.0248Z" fill="white"/>
						<path d="M7.34294 18.5373C6.34445 18.5373 5.34655 18.5373 4.34806 18.5373C4.21122 18.5412 4.07457 18.5248 3.94264 18.4886C3.78068 18.434 3.64235 18.3265 3.55044 18.1837C3.45854 18.0409 3.41853 17.8714 3.43703 17.7032C3.45856 17.5276 3.54047 17.3647 3.66902 17.2419C3.79757 17.119 3.96494 17.0436 4.14303 17.0283C4.18638 17.0248 4.22988 17.0237 4.27335 17.0248C6.31974 17.0248 8.36613 17.0248 10.4125 17.0248C10.9257 17.0248 11.2697 17.3617 11.2471 17.8327C11.2375 18.0013 11.1697 18.1615 11.055 18.2867C10.9403 18.4118 10.7857 18.4942 10.617 18.5202C10.5165 18.5329 10.4153 18.5384 10.3141 18.5368C9.32408 18.5379 8.3337 18.5381 7.34294 18.5373Z" fill="white"/>
						<path d="M14.6927 12.8908C14.6934 13.0059 14.6845 13.1208 14.6661 13.2345C14.5815 13.5983 14.2224 13.8343 13.8309 13.796C13.6544 13.7725 13.4915 13.6891 13.3703 13.5601C13.249 13.431 13.1768 13.2643 13.166 13.0884C13.1602 12.9601 13.1614 12.8312 13.166 12.7028C13.166 12.5035 13.2461 12.3123 13.3886 12.1713C13.5311 12.0304 13.7244 11.9512 13.9259 11.9512C14.1274 11.9512 14.3207 12.0304 14.4632 12.1713C14.6057 12.3123 14.6858 12.5035 14.6858 12.7028C14.6858 12.767 14.6858 12.8312 14.6858 12.8959L14.6927 12.8908Z" fill="white"/>
						<path d="M12.5987 4.21554C12.5987 3.70794 12.5987 3.20033 12.5987 2.69273C12.5987 2.24127 12.9387 1.90039 13.3696 1.90783C13.8005 1.91528 14.1162 2.24242 14.1185 2.68929C14.1225 3.49768 14.1237 4.30549 14.1185 5.11388C14.1185 5.25596 14.1596 5.32872 14.2922 5.38945C14.6322 5.54528 14.9652 5.7183 15.2982 5.88903C15.7268 6.10903 15.8745 6.52669 15.6712 6.93231C15.4766 7.32018 15.0422 7.44794 14.6177 7.24112C14.1138 6.99304 13.6146 6.73523 13.1084 6.49174C12.758 6.3233 12.5872 6.0632 12.5982 5.67476C12.6068 5.18836 12.5987 4.70195 12.5987 4.21554Z" fill="white"/>
						</g>
						<defs>
						<clipPath id="clip0_5898_15832">
						<rect width="19.2" height="22" fill="white"/>
						</clipPath>
						</defs>
					</svg>
				</Link>
			</div>

			<div className="td-mobile-wallet-detail__panel">
				<h2 className="td-mobile-wallet-detail__panel__title">
					{wallet?.currency.toUpperCase()}
				</h2>
				<div className="td-mobile-wallet-detail__panel__row--contrast">
					<span className="td-mobile-wallet-detail__panel__row__text">
						{intl.formatMessage({ id: 'page.mobile.wallets.detail.total' })}
					</span>
					<div className="td-mobile-wallet-detail__panel__row__number">
						<span>{parseFloat(formatNumber(totalBalance + totalLocked, wallet?.fixed))}</span>
						{/* <br />
						<span className="td-mobile-wallet-detail__panel__row__number__estimate">
							≈ $&nbsp;
							<ConvertUsd
								value={Number(totalBalance)}
								symbol={wallet?.currency || ''}
								precision={4}
								defaultValue={'0.00'}
							/>
						</span> */}
					</div>
				</div>
				<div className="td-mobile-wallet-detail__panel__row">
					<span className="td-mobile-wallet-detail__panel__row__text">
						{intl.formatMessage({ id: 'page.mobile.wallets.detail.availible' })}
					</span>
					<span className="td-mobile-wallet-detail__panel__row__number">
						{parseFloat(Number(totalBalance)?.toFixed(wallet?.fixed)) || '0'}
					</span>
				</div>
				<div className="td-mobile-wallet-detail__panel__row">
					<span className="td-mobile-wallet-detail__panel__row__text">
						{intl.formatMessage({ id: 'page.mobile.wallets.detail.locked' })}
					</span>
					<span className="td-mobile-wallet-detail__panel__row__number">
						{parseFloat(Number(totalLocked)?.toFixed(wallet?.fixed)) || '0'}
					</span>
				</div>
				<div className="td-mobile-wallet-detail__panel__row--contrast">
					<span className="td-mobile-wallet-detail__panel__row__text">
						{intl.formatMessage({ id: 'page.body.wallets.table.equivalent' }) + '(USD)'}
					</span>
					<span className="td-mobile-wallet-detail__panel__row__number">
						{useConvertToUSD(totalBalance, wallet?.currency.toUpperCase(), wallet?.fixed) || '0'}
					</span>
				</div>

				<div className="td-mobile-wallet-detail__panel__buttons">
					<Link to={`/wallets/${wallet?.currency}/withdraw`} className="td-mobile-wallet-detail__panel__buttons__btn">
						{intl.formatMessage({ id: 'page.body.wallets.tabs.withdraw' })}
					</Link>
					<Link
						to={`/wallets/${wallet?.currency}/deposit`}
						className="td-mobile-wallet-detail__panel__buttons__btn td-mobile-wallet-detail__panel__buttons__btn--main-color"
					>
						{intl.formatMessage({ id: 'page.body.wallets.tabs.deposit' })}
					</Link>
				</div>
			</div>

			<div className="td-mobile-wallet-detail__market">
				<span className="td-mobile-wallet-detail__market__title">
					{intl.formatMessage({ id: 'page.mobile.wallets.detail.marketTitle' })}
				</span>
				<div className="td-mobile-wallet-detail__market__list">
					{listMarket.map((item, index) => {
                        const changePercentage = marketTickers[item.id] ? marketTickers[item.id].price_change_percent : "+0.0%";
                        const numberChangePercentage = parseFloat(changePercentage.slice(0, changePercentage.length - 1));
						return (
							<div className="td-mobile-wallet-detail__market__list__item" onClick={() => redirectToTrading(item)}>
								<div className="td-mobile-wallet-detail__market__list__item__content">
									<div className="td-mobile-wallet-detail__market__list__item__content__market-pair">
										{item.base_unit.toUpperCase()}/{item.quote_unit.toUpperCase()}
									</div>
									<div className="td-mobile-wallet-detail__market__list__item__content__subtitle">
										{translate('page.mobile.wallets.detail.market.description1')}
										<span style={{ color: numberChangePercentage < 0 ? "var(--system-red)" : "var(--primary-color" }}>
                                            {changePercentage}
                                        </span>
										{translate('page.mobile.wallets.detail.market.description2')}
									</div>
								</div>
								<div className="td-mobile-wallet-detail__market__list__item__icon">
									<GoBackIcon />
								</div>
							</div>
						)
					})}
				</div>
				{/* <MarketList isShowTHead={false} listMarket={listMarket} hideFavorite={true} /> */}
			</div>
		</div>
	);
};
