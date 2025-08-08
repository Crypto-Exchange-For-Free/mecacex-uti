import { commasToNumber } from 'helpers/commasToNumber';
import { formatNumber } from 'helpers/formatNumber';
import { selectCurrencies } from 'modules';
import * as React from 'react';
import { useSelector } from 'react-redux';

// tslint:disable-next-line: no-empty-interface
interface ConvertUsdProps {
    value: number | string;
    precision?: number;
    symbol: string;
    defaultValue?: number | string;
}

function isCommasNumber(str) {
    return /^\d+(?:,\d+)*$/g.test(str);
}

export const ConvertUsd: React.FC<ConvertUsdProps> = ({ value, symbol, precision }) => {
    const currencies = useSelector(selectCurrencies);
    const currency = currencies.find(e => e.id.toLowerCase() === symbol?.toLowerCase());
    const convertValue = isCommasNumber(String(value)) ? commasToNumber(value) : Number(value);
    return <>{formatNumber(convertValue * (Number(currency?.price) || 0), precision)}</>;
};
