import Decimal from 'decimal.js';
import { isEqual } from 'lodash';
import { selectChildCurrencies, selectCurrecyIdWalletsObj } from 'modules';
import { useSelector } from 'react-redux';

export function useGetWalletParentBalance() {
    const walletObj = useSelector(selectCurrecyIdWalletsObj, isEqual);
    const childCurrencies = useSelector(selectChildCurrencies, isEqual);

    const currencyWallets = childCurrencies.map(childCurrency => ({
        ...childCurrency,
        balance: walletObj[childCurrency.id] ? walletObj[childCurrency.id].balance : 0,
        locked: walletObj[childCurrency.id] ? walletObj[childCurrency.id].locked : 0,
    }));
    const parentBalance = currencyWallets.reduce(
        (prev, curr) =>
            Decimal.sum(
                prev,
                new Decimal(curr.balance ?? 0).toFixed(curr.precision, Decimal.ROUND_DOWN),
            ),
        new Decimal(0),
    );

    return parentBalance;
}
