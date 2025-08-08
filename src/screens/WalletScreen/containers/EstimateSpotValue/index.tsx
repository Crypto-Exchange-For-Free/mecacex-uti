import classNames from 'classnames';
import { formatNumber } from 'helpers/formatNumber';
import { useTranslate } from 'hooks/useTranslate';
import { isEqual, maxBy, toLower, toUpper } from 'lodash';
import capitalize from 'lodash/capitalize';
import {
    Currency,
    selectAllChildCurrencies,
    selectCurrencies,
    selectWallets,
    Wallet,
} from 'modules';
import NP from 'number-precision';
import React from 'react';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { BUTTONS_HEADER, BUTTONS_NAVIGATION } from 'screens/WalletScreen/constants';
import { WalletContext } from 'screens/WalletScreen/context/WalletContext';
import { VALUATION_PRIMARY_CURRENCY } from '../../../../constants';
import { DepositIcon } from 'screens/WalletScreen/assets/DepositIcon';
import { WithdrawIcon } from 'screens/WalletScreen/assets/WithdrawIcon';
import { HistoryIcon } from 'screens/WalletScreen/assets/HistoryIcon';
import appRouter from 'routes/AppRoute';

export const EstimateValue = React.memo(() => {
    const { currentTabHeader } = React.useContext(WalletContext);

    const history = useHistory();
    const wallets = useSelector(selectWallets, isEqual);
    const currencies = useSelector(selectCurrencies, isEqual);
    const allChildCurrencies = useSelector(selectAllChildCurrencies);

    const translate = useTranslate();

    const topCoin = maxBy(
        wallets.filter(
            (wallet: Wallet) =>
                !allChildCurrencies.map(cur => cur.id).includes(wallet.currency) &&
                wallet.type === 'coin',
        ),
        (wallet: Wallet) => {
            const total = NP.plus(wallet.balance || 0, wallet.locked || 0);
            const priceCurrencyCoin = currencies.find(currency => currency.id === wallet.currency)
                ?.price;
            const USDTvalue = priceCurrencyCoin && NP.times(priceCurrencyCoin, total);
            return USDTvalue;
        },
    );

    const cardButton: Array<{ label: string; icon: any; redirect: () => void }> = [
        {
            label: translate('page.wallet.cardAction.deposit'),
            icon: DepositIcon,
            redirect: () => appRouter.redirectToDesktopDeposit(topCoin?.currency ?? 'btc'),
        },
        {
            label: translate('page.wallet.cardAction.withdraw'),
            icon: WithdrawIcon,
            redirect: () => appRouter.redirectToDesktopWithdraw(topCoin?.currency ?? 'btc'),
        },
        {
            label: translate('page.wallet.cardAction.history'),
            icon: HistoryIcon,
            redirect: () => appRouter.redirectToHistory(),
        },
    ];

    React.useEffect(() => {
        BUTTONS_NAVIGATION.includes(currentTabHeader) && history.push(`/${currentTabHeader}`);
    }, [currentTabHeader]);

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

    return (
        <div className='wallet-container-estimated-value'>
            <div className='wallet-container-estimated-value__card'>
                <div className='wallet-container-estimated-value__card__heading'>
                    {translate('page.body.trade.header.marketDepths.content.cumulativeValue')}
                </div>
                <div className='wallet-container-estimated-value__card__total-center'>
                    <div className='wallet-container-estimated-value__card__bottom'>
                        <div className='wallet-container-estimated-value__card__bottom__coin'>
                            {formatNumber(getEstimateValue(), 6)}
                            <span className='wallet-container-estimated-value__card__bottom__coin__unit'>
                                {toUpper(VALUATION_PRIMARY_CURRENCY)}
                            </span>
                            <span className='wallet-container-estimated-value__card__bottom__coin__cost'>
                                ≈ {formatNumber(getTotalUSDTValue(), 6)} USD
                            </span>
                        </div>
                    </div>
                </div>
                <div className='wallet-container-estimated-value__card-action'>
                    {cardButton.map((btn, index) => (
                        <React.Fragment key={btn.label}>
                            <button
                                className={`wallet-container-estimated-value__card-action__btn`}
                                // onClick={() => handleChange({ currentTabHeader: btnName, })}
                                onClick={btn.redirect}
                            >
                                {btn.icon()}
                                {capitalize(btn.label)}
                            </button>
                            {(index + 1) % 2 === 0 && (
                                // <div className="wallet-container-estimated-value__card-action__spacer"></div>
                                <div></div>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>
    );
});
