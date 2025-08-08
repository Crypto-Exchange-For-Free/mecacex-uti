import Decimal from 'decimal.js';

function getPrecision(number: number): number {
    return new Decimal(number).decimalPlaces();
}
export default getPrecision;
