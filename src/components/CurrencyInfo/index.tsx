import Decimal from 'decimal.js';
import Precision from 'enums/Precision';
import { isEqual } from 'lodash';
import * as React from 'react';
import { FormattedMessage } from 'react-intl';
import { useSelector } from 'react-redux';
import {
    selectChildCurrencies,
    selectCurrecyIdWalletsObj,
    selectCurrencies,
    Wallet,
} from '../../modules';

export interface CurrencyInfoProps {
    // child or parent
    currency_id: string;
}

const CurrencyInfoComponent: React.FunctionComponent<CurrencyInfoProps> = (
    props: CurrencyInfoProps,
) => {
    const currencies = useSelector(selectCurrencies, isEqual);
    const walletObj = useSelector(selectCurrecyIdWalletsObj, isEqual);
    const childCurrencies = useSelector(selectChildCurrencies, isEqual);
    const currencyWallets = childCurrencies.map(childCurrency => ({
        ...childCurrency,
        balance: walletObj[childCurrency.id] ? walletObj[childCurrency.id].balance : 0,
        locked: walletObj[childCurrency.id] ? walletObj[childCurrency.id].locked : 0,
    }));

    const info = currencies.find(
        currency => currency.id.toLowerCase() === props.currency_id.toLowerCase(),
    );
    const totalBalance = currencyWallets.reduce(
        (x, y) => Decimal.sum(x, y.balance ?? 0),
        new Decimal(0),
    );
    const totalLocked = currencyWallets.reduce(
        (x, y) => Decimal.sum(x, y.locked ?? 0),
        new Decimal(0),
    );

    return (
        <div className='cr-wallet-item__single'>
            {/* <CurrencyIcon width={100} currency_id={props.currency_id} isCircle /> */}
            <div className='info-grid'>
                <div className='item1'>
                    <FormattedMessage id='page.body.wallets.balance' />
                </div>
                <div className='item2'>
                    <FormattedMessage id='page.body.wallets.locked' />
                </div>
                <div className='item3'>
                    {totalBalance.toFixed(info?.precision ?? Precision.DEFAULT, Decimal.ROUND_DOWN)}
                </div>
                <div className='item4'>
                    {totalLocked.toFixed(info?.precision ?? Precision.DEFAULT, Decimal.ROUND_DOWN)}
                </div>
            </div>
        </div>
    );
};

const CurrencyInfo = React.memo(CurrencyInfoComponent);
export { CurrencyInfo };
