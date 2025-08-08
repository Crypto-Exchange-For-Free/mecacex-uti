import Decimal from 'decimal.js';
import { convertEtoNumber } from './convertEtoNumber';

function formatWithLeadingZeros(number: Decimal.Value, leadingZeroGroupSize: number = 6) {
    // Convert the number to a string with enough decimal places
    let numberStr = new Decimal(number).toString();

    if (numberStr.includes('e')) {
        numberStr = convertEtoNumber(numberStr);
    }

    const match = numberStr.includes('.');

    if (!match) {
        return numberStr;
    }

    let zeroCount = 0;
    const [sign, decimal] = numberStr.split('.');

    for (let i = 1; i < decimal.length; i++) {
        if (decimal[i] === '0') {
            zeroCount++;
        } else {
            break;
        }
    }

    if (zeroCount === 0) {
        return numberStr;
    }

    const decimalNumber = decimal.substring(zeroCount + 1, decimal.length);

    return `${sign}.0{${zeroCount + 1}}${decimalNumber}`;
}
export default formatWithLeadingZeros;
