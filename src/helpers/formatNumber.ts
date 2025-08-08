import Decimal from 'decimal.js';
import Precision from 'enums/Precision';
import { convertEtoNumber } from './convertEtoNumber';
import formatWithLeadingZeros from './formatWithLeadingZeros';
import getPrecision from './getPercision';
import { toNumber, toString } from 'lodash';
/**
 * It takes a number and returns a string with commas in the right places.
 * @param {any} value - any - The value to be formatted.
 * @param {number} [precision] - number of decimal places to round to
 * @returns A function that takes two parameters, value and precision.
 */

interface OptionsFormatter {
    precision?: number;
    isRemoveZero?: boolean;
    type?: 'display' | 'input';
}
export const formatNumber = (
    value?: Decimal.Value,
    precision?: number | OptionsFormatter,
): string => {
    let fixed: undefined | number;
    let type: OptionsFormatter['type'] = 'display';
    let isRemoveZero = false;
    if (typeof value === 'string') {
        value = value.replaceAll(',', '');

        if (Number.isNaN(Number(value))) {
            return value;
        }
    }
    if (!value) {
        return '0';
    }

    if (typeof precision === 'number') {
        fixed = precision;
    } else {
        fixed = precision?.precision;
        type = precision?.type ?? 'display';
        isRemoveZero = Boolean(precision?.isRemoveZero);
    }

    if(type ==='display'){
        value = new Decimal(value ?? 0);
        if (fixed) {
            value = value.toFixed(fixed, Decimal.ROUND_DOWN);
        }
    }else{
        if (fixed) {
            value = toString(toNumber(value).toFixed(fixed));
        }
    }
    value = value.toString();
    let result = value;
    const precisionValue = getPrecision(Number(result));

    if (value.includes('e') || precisionValue > Precision.MAX) {
        result = convertEtoNumber(value);
        //handle leadingzeros
        if (type === 'display') {
            return formatWithLeadingZeros(result);
        }
    }

    if (isRemoveZero) {
        result = result.replace(/\.?0+$/, '');
    }

    const stringFormat = `${result}`;
    const x = stringFormat.split('.');
    let x1 = x[0];
    const x2 = x.length > 1 ? `.${x[1]}` : '';
    const regex = /(\d+)(\d{3})/;
    while (regex.test(x1)) {
        x1 = x1.replace(regex, '$1,$2');
    }
    return x1 + x2;
};
