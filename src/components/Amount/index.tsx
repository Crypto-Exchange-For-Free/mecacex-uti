import React from 'react';
import { formatNumber } from 'helpers/formatNumber';

interface AmountProps {
	amount: number;
	precision?: number;
}
const Amount = ({ amount, precision }: AmountProps) => {
	if (typeof amount === 'number') return <>{formatNumber(amount, precision)}</>;
	return amount;
};

export default Amount;
