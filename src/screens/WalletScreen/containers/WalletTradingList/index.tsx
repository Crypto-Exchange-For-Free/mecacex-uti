import { useTranslate } from 'hooks/useTranslate';
import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router';
import { ReactTable } from 'components';
import { CurrencyIcon } from 'components/CurrencyIcon';
import { formatNumberByMilestone, formatNumberStandard } from 'helpers/formatNumberStandard';
import { isEqual } from 'lodash';
import _toLower from 'lodash/toLower';
import _toNumber from 'lodash/toNumber';
import _toUpper from 'lodash/toUpper';
import {
    fetchListCompetition,
    selectAllChildCurrencies,
    selectCompetitionList,
    selectCurrencies,
    selectStakingList,
    selectWallets,
    Wallet,
} from 'modules';
import NP, { plus } from 'number-precision';
import { BsSearch } from 'react-icons/bs';
import { FcMoneyTransfer } from 'react-icons/fc';
import { WalletContext } from 'screens/WalletScreen/context/WalletContext';


NP.enableBoundaryChecking(false); // default param is true

export const WalletTradingList = () => {
    const { currentTabHeader } = React.useContext(WalletContext);

    const [searchInputState, setSearchInputState] = React.useState('');
    const [hideSmallBalanceState, setHideSmallBalanceState] = React.useState<boolean>(false);
    const refCallDepositAddress = useRef(false);

    //translate
    const translate = useTranslate();
    const dispatch = useDispatch();
    const withdrawButtonLabel = translate('page.body.wallets.tabs.withdraw');
    const depositButtonLabel = translate('page.body.wallets.tabs.deposit');

    const competitionList = useSelector(selectCompetitionList);
    const competitionRunning = competitionList?.filter(competition => (new Date(competition.startDate) <= new Date) && (new Date(competition.endDate) > new Date))
    useEffect(() => {
        if (competitionList.length === 0) {
            dispatch(fetchListCompetition());
        }
    }, [dispatch]);
    // history
    const history = useHistory();

    // selector data
    const wallets = useSelector(selectWallets, isEqual);
    const currencies = useSelector(selectCurrencies, isEqual);
    const allChildCurrencies = useSelector(selectAllChildCurrencies);
    const stakes = useSelector(selectStakingList);
    const stakesRunning = stakes.filter(i => i.status === 'running');
    // const currenciesEnabledDeposit = useDeepMemo(() => {
    //     return currencyDepositNullableList.filter(currencyId => {
    //         const currency = currencies.find(
    //             currency => currency.id.toLowerCase() === currencyId.toLowerCase(),
    //         );

    //         return currency?.deposit_enabled;
    //     });
    // }, [currencyDepositNullableList, currencies]);

    // useDeepEffect(() => {
    //     if (currenciesEnabledDeposit.length > 0 && refCallDepositAddress.current === false) {
    //         currenciesEnabledDeposit.forEach(currency => {
    //             dispatch(
    //                 walletsAddressFetch({
    //                     currency,
    //                     retry: false,
    //                 }),
    //             );
    //         });
    //         refCallDepositAddress.current = true;
    //     }
    // }, [currenciesEnabledDeposit, refCallDepositAddress.current]);
    // React.useEffect(() => {
    //     dispatch(fetchListCompetition());
    //     dispatch(stakingListFetch());
    // }, []);
    // TODO: Defined interface for columns
    const columns = [
        { Header: translate('page.body.wallets.table.coin'), accessor: 'coin' },
        { Header: translate('page.body.wallets.table.wallet'), accessor: 'total' },
        { Header: translate('page.body.wallets.table.available'), accessor: 'available' },
        { Header: translate('page.body.wallets.table.amount'), accessor: 'amount' },
        { Header: translate('page.body.wallets.table.equivalent'), accessor: 'equivalent' },
        { Header: translate('page.body.wallets.table.action'), accessor: 'action' },
    ];

    const convertAmount = (amount: number, fixed: number) => {
        const result = formatNumberByMilestone(amount, 100_000_000, fixed);
        return result;
    };

    const getConditionFilter = (wallet: Wallet) => {
        const isHidingZeroBalance = hideSmallBalanceState
            ? plus(_toNumber(wallet.balance), _toNumber(wallet.locked)) > 0
            : true;
        return (
            isHidingZeroBalance &&
            wallet.type === currentTabHeader &&
            !allChildCurrencies.map(cur => cur.id).includes(wallet.currency) &&
            (
                _toLower(wallet.currency).includes(_toLower(searchInputState)) ||
                _toLower(wallet.name).includes(_toLower(searchInputState))
            )
        );
    };

    // TODO: Rename classnames, and optimize code
    const walletCoinList = wallets
        .filter(getConditionFilter)
        .map(wallet => {
            const childCurrencies = allChildCurrencies
                .filter(childCurrency => childCurrency.parent_id === wallet.currency)
                .map(childCurrency => childCurrency.id);

            const allChildWallets = wallets.filter(wallet =>
                childCurrencies.includes(wallet.currency),
            );
            const allCurrencies = currencies.filter(currency =>
                childCurrencies.includes(currency.id),
            );

            const totalChildBalances = allChildWallets
                .map(child => Number(child.balance) || 0)
                .reduce((x, y) => x + y, 0);
            const totalChildLocked = allChildWallets
                .map(child => Number(child.locked) || 0)
                .reduce((x, y) => x + y, 0);

            const childDepositEnabled = allCurrencies.map(child => child.deposit_enabled);
            const isLeastChildDepositEnabled = childDepositEnabled.find(
                isEnabled => isEnabled === true,
            );
            const childWithdrawEnabled = allCurrencies.map(child => child.withdrawal_enabled);
            const isLeastChildWithdrawEnabled = childWithdrawEnabled.find(
                isEnabled => isEnabled === true,
            );

            const totalBalance = plus(_toNumber(wallet.balance), totalChildBalances);
            const totalLocked = plus(Number(wallet.locked) || 0, totalChildLocked);
            return {
                ...wallet,
                total: plus(
                    _toNumber(wallet.balance),
                    _toNumber(wallet.locked),
                    totalChildBalances,
                    totalChildLocked,
                ),
                balance: totalBalance,
                locked: totalLocked,
                isChildDepositEnabled: isLeastChildDepositEnabled,
                isChildWithdrawEnabled: isLeastChildWithdrawEnabled,
            };
        })
        .filter(wallet => (hideSmallBalanceState ? wallet.total > 0 : true))
        .sort((prev_wallet, next_wallet) => next_wallet.total - prev_wallet.total)
        .map(wallet => {
            const total = NP.plus(wallet.balance || 0, wallet.locked || 0);
            const balanceCurrencyCoin = wallet.balance ? wallet.balance : 0;
            const priceCurrencyCoin = currencies.find(currency => currency.id === wallet.currency)
                ?.price;
            const USDTvalue = priceCurrencyCoin && NP.times(priceCurrencyCoin, total);

            const { fixed } = wallets.find(w => w.currency === wallet.currency) || { fixed: 8 };

            const { deposit_enabled, withdrawal_enabled } = currencies.find(
                currency => _toLower(currency.id) === _toLower(wallet.currency),
            ) || { deposit_enabled: false, withdrawal_enabled: false };

            const inlineStyle = {
                cursor: 'not-allowed',
                color: 'rgba(132, 142, 156, 0.35)',
            };
            const currentEvent = competitionRunning.find(
                competition => _toLower(competition.currencyId) === _toLower(wallet.currency),
            );
            const currentStake = stakesRunning.find(
                stake => _toLower(stake.currency_id) === _toLower(wallet.currency),
            );

            return {
                coin: (
                    <div className='wallet-component-body__item-type'>
                        <div>
                            <CurrencyIcon
                                currency_id={wallet.currency}
                                className='wallet-component-body__item-type__image'
                            />{' '}
                        </div>
                        <div className='ml-3'>
                            <div>{_toUpper(wallet.currency)}</div>
                            <div>
                                <span className='text-secondary'>{wallet.name}</span>
                            </div>
                        </div>
                    </div>
                ),
                total: <span>{convertAmount(total > 0 ? total : 0, fixed)}</span>,
                available: (
                    <span>{convertAmount(wallet.balance > 0 ? wallet.balance : 0, fixed)}</span>
                ),
                amount: (
                    <span className='text-secondary'>
                        {convertAmount(wallet.locked > 0 ? wallet.locked : 0, fixed)}
                    </span>
                ),
                equivalent: (
                    <span className='text-secondary'>
                        {formatNumberStandard({
                            value: USDTvalue,
                        })}{' '}
                        USD
                    </span>
                ),
                action: (
                    <div className='text-center d-flex justify-content-start w-100'>
                        <button
                            className='deposit-button'
                            disabled={!deposit_enabled && !wallet.isChildDepositEnabled}
                            style={
                                !deposit_enabled && !wallet.isChildDepositEnabled ? inlineStyle : {}
                            }
                            onClick={() =>
                                history.push({
                                    pathname:
                                        `/wallets/deposit/${currentTabHeader}/` +
                                        _toUpper(wallet.currency),
                                })
                            }
                        >
                            {depositButtonLabel}
                        </button>

                        <button
                            className='withdraw-button'
                            style={
                                !withdrawal_enabled && !wallet.isChildWithdrawEnabled
                                    ? inlineStyle
                                    : {}
                            }
                            disabled={!withdrawal_enabled && !wallet.isChildWithdrawEnabled}
                            onClick={() =>
                                history.push({
                                    pathname:
                                        `/wallets/withdraw/${currentTabHeader}/` +
                                        _toUpper(wallet.currency),
                                })
                            }
                        >
                            {withdrawButtonLabel}
                        </button>
                        {currentEvent && (
                            <button
                                className='withdraw-button'
                                onClick={() =>
                                    history.push({
                                        pathname:
                                            `/competitions/detail/${currentEvent.id}`
                                    })
                                }
                            >
                                {translate("page.new.competition.viewevent")}
                            </button>
                        )}
                        {/* {currentStake && (
                            <button
                                className='stake-button'
                                onClick={() =>
                                    history.push(`/invest-pool/detail/${currentStake.stake_id}`)
                                }
                            >
                                {translate('page.stake.header.title')} <FcMoneyTransfer />
                            </button>
                        )} */}
                    </div>
                ),
            };
        });

    const renderWalletListTable = () => {
        return <ReactTable isLoading={!walletCoinList?.length} columns={columns} data={[...walletCoinList]} />;
    };

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) =>
        setSearchInputState(_toUpper(e.target.value));

    return (
        <div className='wallet-container-trading-list'>
            <div className='wallet-container-trading-list-header'>
                <div className='search-wrapper'>
                    <div className='search-wrapper-icon'>
                        <BsSearch />
                    </div>
                    <input
                        value={searchInputState}
                        onChange={e => onChange(e)}
                        className='search-input'
                        type='text'
                        placeholder={translate('page.body.wallets.search.placeholder')}
                    />
                </div>

                {/* <div className="checkbox-input d-flex flex-row align-items-center">
					<span className="checkbox bounce mr-2">
						<input
							type="checkbox"
							checked={hideSmallBalanceState}
							onChange={e => setHideSmallBalanceState(e.target.checked)}
						/>
						<svg viewBox="0 0 21 21">
							<polyline points="5 10.75 8.5 14.25 16 6"></polyline>
						</svg>
					</span>
					<span className="text-black">{translate('page.body.plugins.wallet.list.button.hideSmallBalance')}</span>
				</div> */}
            </div>
            <div className='wallet-container-trading-list-item'>
                <div className='table-data'>{renderWalletListTable()}</div>
            </div>
        </div>
    );
};
