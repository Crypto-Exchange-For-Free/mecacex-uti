import { Checkbox } from 'antd';
import { Link } from 'components/Link';
import { calcWalletsData, formatNumber } from 'helpers';
import { formatNumberByMilestone } from 'helpers/formatNumberStandard';
import { useAllChildCurrenciesFetch } from 'hooks/useAllChildCurrenciesFetch';
import { useDocumentTitle } from 'hooks/useDocumentTitle';
import { useMarketsFetch } from 'hooks/useMarketsFetch';
import { useMarketsTickersFetch } from 'hooks/useTickersFetch';
import React, { useCallback, useMemo, useState } from 'react';
// import { useRangerConnectFetch } from 'hooks/useRangerConnectFetch';
import { SortAsc, SortDefault, SortDesc } from 'assets/icons';
import { ConvertUsd } from 'components/ConvertUsd';
import { useTranslate } from 'hooks/useTranslate';
import { useWalletsFetch } from 'hooks/useWalletsFetch';
import toNumber from 'lodash/toNumber';
import { DepositIcon, HistoryIcon, SearchIcon, WithdrawIcon } from 'mobile/assets/icons';
import rightArrowIcon from 'mobile/assets/icons/WalletScreen/rightArrow.svg';
import { EstimatedValue } from 'mobile/components/EstimatedValue';
import { DebounceInput } from 'react-debounce-input';
import { useIntl } from 'react-intl';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router';
import appRouter from 'routes/AppRoute';
import {
    ChildCurrency,
    Currency,
    selectAllChildCurrencies,
    selectAllChildCurrenciesObj,
    selectCurrencies,
    selectWallets,
} from '../../../modules';
import NP from 'number-precision';
import { toLower } from 'lodash';
import Precision from 'enums/Precision';

export const VALUATION_PRIMARY_CURRENCY = 'BTC';
enum SortBy {
    INIT,
    NAME,
    PRICE,
    NAME_REVERSE,
    PRICE_REVERSE,
}
type WalletBodyContent = 'MY_ACCOUNT' | 'SPOT';

export const NewWalletsMobileScreen = () => {
    const intl = useIntl();
    const translate = useTranslate();
    const history = useHistory();
    const [walletBodyContent, setWalletBodyContent] = useState<WalletBodyContent>('MY_ACCOUNT');

    useDocumentTitle(intl.formatMessage({ id: 'page.mobile.wallets.title' }));
    useWalletsFetch();
    useAllChildCurrenciesFetch();
    useMarketsFetch();
    useMarketsTickersFetch();
    // useRangerConnectFetch();

    const currencies = useSelector(selectCurrencies);
    const wallets = useSelector(selectWallets);
    const allChildCurrencies: ChildCurrency[] = useSelector(selectAllChildCurrencies);
    const allChildCurrenciesObj: Record<string, ChildCurrency> = useSelector(
        selectAllChildCurrenciesObj,
    );

    const [modeDisplay, setModeDisplay] = React.useState<'fiat' | 'coin'>('coin');
    const [searchString, setSearchString] = useState<string>('');
    const [hideSmallBalance, setHideSmallBalance] = useState<boolean>(false);

    const convertAmount = useCallback(
        (amount: number, fixed: number) => formatNumberByMilestone(amount, 100_000_000, fixed),
        [],
    );
    const convertUsd = useCallback((value, fromCurrency, precision) => {
        const currencyPrice = currencies.find(currency => currency.id === fromCurrency)?.price ?? 0;
        return parseFloat((value * currencyPrice).toFixed(precision));
    }, []);

    // const getModeClassNames = useCallback(
    // 	(type: typeof modeDisplay) =>
    // 		classNames('td-mobile-wallets__mode-crypto w-50 text-center mode-item', {
    // 			'mode--active': modeDisplay === type,
    // 		}),
    // 	[],
    // );

    const [walletListItemsSort, setWalletListItemsSort] = useState<SortBy>(SortBy.INIT);
    const getSortCondition = useCallback(() => {
        switch (walletListItemsSort) {
            case SortBy.INIT:
                return (a, b) => toNumber(b.total) - toNumber(a.total);
            case SortBy.NAME:
                return (a, b) => (a.currency > b.currency ? 1 : -1);
            case SortBy.NAME_REVERSE:
                return (a, b) => (a.currency < b.currency ? 1 : -1);
            case SortBy.PRICE:
                return (a, b) => toNumber(b.total) - toNumber(a.total);
            case SortBy.PRICE_REVERSE:
                return (a, b) => toNumber(a.total) - toNumber(b.total);
        }
    }, [walletListItemsSort]);

    const data = useMemo(
        () =>
            calcWalletsData(wallets, allChildCurrencies)
                .filter(({ currency, total }) => {
                    if (!currency.includes(searchString.toLowerCase().trim())) {
                        return false;
                    }

                    if (hideSmallBalance && Number(total) <= 0) {
                        return false;
                    }

                    return !allChildCurrenciesObj[currency];
                })
                .filter(item => item.type === 'coin')
                .sort((a, b) => toNumber(a.total) - toNumber(b.total)),
        [wallets, allChildCurrencies, allChildCurrenciesObj, searchString],
    );

    const walletListItems = data.sort(getSortCondition());
    const topWalletCurrencyId = walletListItems?.length ? walletListItems[0].currency : 'btc';

    function renderNameSortIcon() {
        if (walletListItemsSort === SortBy.NAME) return <SortDesc />;
        if (walletListItemsSort === SortBy.NAME_REVERSE) return <SortAsc />;
        return <SortDefault />;
    }
    function renderPriceSortIcon() {
        if (walletListItemsSort === SortBy.PRICE) return <SortDesc />;
        if (walletListItemsSort === SortBy.PRICE_REVERSE) return <SortAsc />;
        return <SortDefault />;
    }

    function onClickNameSort() {
        if (walletListItemsSort === SortBy.NAME) setWalletListItemsSort(SortBy.NAME_REVERSE);
        else setWalletListItemsSort(SortBy.NAME);
    }
    function onClickPriceSort() {
        if (walletListItemsSort === SortBy.PRICE) setWalletListItemsSort(SortBy.PRICE_REVERSE);
        else setWalletListItemsSort(SortBy.PRICE);
    }

    const getBodyTitle = useCallback(() => {
        switch (walletBodyContent) {
            case 'MY_ACCOUNT':
                return translate('page.body.wallets.tabs.myAccount');
            case 'SPOT':
                return translate('page.body.wallets.tabs.spotAssets');
            default:
                return 'add title';
        }
    }, [walletBodyContent]);

    const getTotalUSDTValue = (): number => {
        return (
            wallets.reduce((valueUSD, wallet) => {
                const price = currencies.find(item => item.id === wallet.currency)?.price || 0;
                const amount = NP.times(Number(wallet.balance), price);
                return NP.plus(valueUSD, amount);
            }, 0) || 0
        );
    };
    const getEstimateValue = (): number => {
        const primaryCurrency = currencies.find(
            (currency: Currency) => currency.id === toLower(VALUATION_PRIMARY_CURRENCY),
        )?.price;
        const totalUSD = getTotalUSDTValue();
        if (!primaryCurrency || !totalUSD) {
            return 0;
        }
        return NP.divide(totalUSD, primaryCurrency);
    };

    const walletNavContent = [
        {
            label: translate('page.wallet.cardAction.deposit'),
            icon: DepositIcon,
            redirect: () => appRouter.redirectToMobileDeposit(topWalletCurrencyId),
        },
        {
            label: translate('page.wallet.cardAction.withdraw'),
            icon: WithdrawIcon,
            redirect: () => appRouter.redirectToMobileWithdraw(topWalletCurrencyId),
        },
        {
            label: translate('page.wallet.cardAction.history'),
            icon: HistoryIcon,
            redirect: () => appRouter.redirectToWalletHistory(),
        },
    ];
    const estimatedValue = formatNumber(getEstimateValue(), Precision.DEFAULT);
    const estimatedSecondaryValue = formatNumber(getTotalUSDTValue(), Precision.DEFAULT);
    const myAccountContent = [
        {
            label: translate('page.body.wallets.myAccount.card.spot'),
            value1: estimatedValue,
            value2: estimatedSecondaryValue,
            handleClick: () => {
                setWalletBodyContent('SPOT');
            },
        },
        // {
        // 	label: translate("page.body.wallets.myAccount.card.funding"),
        // 	percentage: 0.00,
        // 	value1: 0 + " BTC",
        // 	value2: 0 + " AUD",
        // },
    ];

    const renderWalletList = useMemo(
        () =>
            walletListItems.map(_w => (
                <Link
                    to={`/wallets/${_w.currency}/detail`}
                    className='td-mobile-wallets__list__item'
                    key={_w.currency}
                >
                    <div className='td-mobile-wallets__list__item__icon'>
                        <img src={_w.iconUrl} alt={_w.name} />
                    </div>
                    <div className='td-mobile-wallets__list__item__content'>
                        <div className='td-mobile-wallets__list__item__top'>
                            <span className='td-mobile-wallets__list__item__top__text'>
                                {_w.currency.toUpperCase()}
                            </span>
                            <span className='td-mobile-wallets__list__item__top__number'>
                                <span>
                                    {convertAmount(
                                        Number(_w.total) > 0 ? Number(_w.total) : 0,
                                        Number(_w.fixed),
                                    )}
                                </span>
                            </span>
                        </div>
                        <div className='td-mobile-wallets__list__item__bottom'>
                            <span className='td-mobile-wallets__list__item__bottom__text'>
                                {_w.name}
                            </span>
                            <span className='td-mobile-wallets__list__item__bottom__number'>
                                <ConvertUsd
                                    value={Number(_w.total)}
                                    symbol={_w.currency}
                                    precision={4}
                                    defaultValue='0.00'
                                />{' '}
                                $
                            </span>
                        </div>
                    </div>
                    {/* <img src={moreIcon} alt="icon" className='td-mobile-wallets__list__item__more-icon' /> */}
                </Link>
            )),
        [data, modeDisplay],
    );

    const renderWalletBodyContent = useCallback(() => {
        switch (walletBodyContent) {
            case 'SPOT':
                return (
                    <div className='td-mobile-wallets__body__content'>
                        <label
                            className='td-mobile-wallets__header__search-box'
                            htmlFor='td-mobile-wallets-search-box'
                        >
                            <SearchIcon
                                color='#656B7E'
                                className='td-mobile-wallets__header__search-box__icon'
                            />
                            <DebounceInput
                                id='td-mobile-wallets-search-box'
                                className='td-mobile-wallets__header__search-box__input'
                                debounceTimeout={500}
                                onChange={e => setSearchString(e.target.value)}
                                placeholder={'Search'}
                            />
                        </label>
                        <Checkbox
                            onChange={() => setHideSmallBalance(!hideSmallBalance)}
                            className='td-mobile-wallets__body__content__checkbox'
                            checked={hideSmallBalance}
                        >
                            <div
                                className={`td-mobile-wallets__body__content__checkbox__label${
                                    hideSmallBalance ? '--active' : ''
                                }`}
                            >
                                {intl.formatMessage({ id: 'page.mobile.wallets.toggleText' })}
                            </div>
                        </Checkbox>
                        <div className='td-mobile-wallets__body__content__list-header'>
                            <div
                                className='td-mobile-wallets__body__content__list-header__item'
                                onClick={onClickNameSort}
                            >
                                {translate('page.body.wallets.table.coin')}
                                {renderNameSortIcon()}
                            </div>
                            <div
                                className='td-mobile-wallets__body__content__list-header__item'
                                onClick={onClickPriceSort}
                            >
                                {translate('page.body.wallets.table.price') + ' (USDT)'}
                                {renderPriceSortIcon()}
                            </div>
                            {/* <div className="td-mobile-wallets__body__content__list-header__item" style={{ width: 37, marginLeft: 20 }}>{translate('page.body.wallets.table.more')}</div> */}
                        </div>
                        {renderWalletList}
                    </div>
                );
            case 'MY_ACCOUNT':
                return (
                    <div className='td-mobile-wallets__body__content'>
                        {myAccountContent.map(item => (
                            <div
                                className='td-mobile-wallets__body__content__card'
                                onClick={item.handleClick}
                                key={item.label}
                            >
                                <div className='td-mobile-wallets__body__content__card__info'>
                                    <div className='td-mobile-wallets__body__content__card__info__label'>
                                        {item.label}
                                    </div>
                                    <div className='td-mobile-wallets__body__content__card__info__value'>
                                        <div className='td-mobile-wallets__body__content__card__info__value__primary'>
                                            {item.value1}
                                        </div>
                                        <div className='td-mobile-wallets__body__content__card__info__value__secondary'>
                                            ~{item.value2} USD
                                        </div>
                                    </div>
                                </div>
                                <img
                                    src={rightArrowIcon}
                                    alt='arrow'
                                    className='td-mobile-wallets__body__content__card__icon'
                                />
                            </div>
                        ))}
                    </div>
                );
        }
    }, [walletBodyContent, searchString, hideSmallBalance, walletListItems]);

    return (
        <div className='td-mobile-wallets'>
            <div className='td-mobile-wallets__title'>
                {translate('page.wallet.assetsOverview')}
            </div>
            <div className='td-mobile-wallets__info'>
                <EstimatedValue
                    estimatedValue={estimatedValue}
                    estimatedSecondaryValue={estimatedSecondaryValue}
                />
                <div className='td-mobile-wallets__info__nav'>
                    {walletNavContent.map(item => (
                        <div
                            className='td-mobile-wallets__info__nav__button'
                            key={item.label}
                            onClick={item.redirect}
                        >
                            {item.icon({ className: 'mobile-wallet-icon' })}
                            <div className='td-mobile-wallets__info__nav__button__label'>
                                {item.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className='td-mobile-wallets__body'>
                {/* <div className="td-mobile-wallets__body__nav">
					<div
						className={`td-mobile-wallets__body__nav__button${walletBodyContent === "MY_ACCOUNT" ? "--active" : ""}`}
						onClick={() => setWalletBodyContent("MY_ACCOUNT")}
					>{translate("page.body.wallets.tabs.myAccount")}</div>
					<div
						className={`td-mobile-wallets__body__nav__button${walletBodyContent === "POPULAR" ? "--active" : ""}`}
						onClick={() => setWalletBodyContent("POPULAR")}
					>{translate("page.body.wallets.tabs.popular")}</div>
				</div> */}
                <div className='td-mobile-wallets__body__title'>{getBodyTitle()}</div>
                {renderWalletBodyContent()}
            </div>

            {/* <div className="td-mobile-wallets__header">
				<label className="td-mobile-wallets__header__search-box" htmlFor="td-mobile-wallets-search-box">
					<SearchIcon className="td-mobile-wallets__header__search-box__icon" />
					<DebounceInput
						id="td-mobile-wallets-search-box"
						className="td-mobile-wallets__header__search-box__input"
						debounceTimeout={500}
						onChange={e => setSearchString(e.target.value)}
					/>
				</label>

				<div className="td-mobile-wallets__header__toggle">
					<span className="td-mobile-wallets__header__toggle__text">
						{intl.formatMessage({ id: 'page.mobile.wallets.toggleText' })}
					</span>
					<label
						className={classnames('td-mobile-wallets__header__toggle__checkbox', {
							'td-mobile-wallets__header__toggle__checkbox--checked': hideSmallBalance,
						})}
						htmlFor="td-mobile-wallet-hide-small-balance"
					>
						<input
							id="td-mobile-wallet-hide-small-balance"
							className={classnames('td-mobile-wallets__header__toggle__checkbox__input', {
								'td-mobile-wallets__header__toggle__checkbox--checked__input': hideSmallBalance,
							})}
							type="checkbox"
							onChange={e => setHideSmallBalance(e.target.checked)}
						/>
						<div
							className={classnames('td-mobile-wallets__header__toggle__checkbox__dot', {
								'td-mobile-wallets__header__toggle__checkbox--checked__dot': hideSmallBalance,
							})}
						/>
					</label>
				</div>
			</div>
			<div className="td-mobile-wallets__mode d-flex">
				<div className={getModeClassNames('coin')} onClick={() => setModeDisplay('coin')}>
					{intl.formatMessage({ id: 'page.mobile.plugins.wallet.tab.crypto' })}
				</div>
				<div className={getModeClassNames('fiat')} onClick={() => setModeDisplay('fiat')}>
					{intl.formatMessage({ id: 'page.mobile.plugins.wallet.tab.fiat' })}
				</div>
			</div>
			<div className="td-mobile-wallets__list">{data.length === 0 ? <Empty /> : renderWalletList}</div> */}
        </div>
    );
};
