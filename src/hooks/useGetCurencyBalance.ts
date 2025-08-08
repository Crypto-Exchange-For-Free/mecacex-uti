import { useSelector } from 'react-redux';
import Decimal from 'decimal.js';
import { isEqual } from 'lodash';
import Precision from 'enums/Precision';
import { selectChildCurrencies, selectCurrecyIdWalletsObj, selectCurrencies } from 'modules';

export const useGetCurencyBalance = (currency_id: string) => {
    const currencies = useSelector(selectCurrencies, isEqual);
    const walletObj = useSelector(selectCurrecyIdWalletsObj, isEqual);
    const childCurrencies = useSelector(selectChildCurrencies, isEqual);
    
    const currencyWallets = childCurrencies.map(childCurrency => ({
        ...childCurrency,
        balance: walletObj[childCurrency.id] ? walletObj[childCurrency.id].balance : 0,
        locked: walletObj[childCurrency.id] ? walletObj[childCurrency.id].locked : 0,
    }));

    const info = currencies.find(
        currency => currency.id.toLowerCase() === currency_id.toLowerCase(),
    );

    const totalBalance = currencyWallets.reduce(
        (x, y) => Decimal.sum(x, y.balance ?? 0),
        new Decimal(0),
    );

    const totalLocked = currencyWallets.reduce(
        (x, y) => Decimal.sum(x, y.locked ?? 0),
        new Decimal(0),
    );

    return {
        totalBalance: totalBalance.toFixed(
            info?.precision ?? Precision.DEFAULT,
            Decimal.ROUND_DOWN,
        ),
        totalLocked: totalLocked.toFixed(info?.precision ?? Precision.DEFAULT, Decimal.ROUND_DOWN),
    };
};
