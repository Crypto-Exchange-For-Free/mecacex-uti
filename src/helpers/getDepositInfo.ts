import { Cryptobase } from 'api';
import { divide, minus, plus, times } from 'number-precision';

const handleWithNormal = (min: number, fee: number, currency: string) => {
	const min_deposit_amount = Number(plus(min, fee));

	return {
		min_deposit_amount: Number.isNaN(min_deposit_amount) ? '-' : min_deposit_amount,
		deposit_fee: Number.isNaN(fee) ? '-' : fee,
		currency: currency.toUpperCase(),
		unit: currency.toUpperCase(),
	};
};

export const handleWithPercent = (min: number, fee: number, currency: string) => {
	const min_deposit_amount = Number(times(min, divide(100, minus(100, fee))));

	return {
		min_deposit_amount: Number.isNaN(min_deposit_amount) ? '-' : min_deposit_amount,
		deposit_fee: Number.isNaN(fee) ? '-' : fee,
		unit: '%',
		currency: currency.toUpperCase(),
	};
};

export const getDepositInfo = (min: number, fee: number, currency: string) => {
	if (Cryptobase.config.depositFee === 'both') {
		if (fee < 1) {
			const min_deposit_amount = Number(fee * min + min).toFixed(4);
			return {
				min_deposit_amount: Number(min_deposit_amount) || '-',
				deposit_fee: Number.isNaN(fee * 100) ? '-' : fee * 100,
				currency: currency.toUpperCase(),
				unit: '%',
			};
		}

		return handleWithNormal(min, fee, currency);
	}

	if (Cryptobase.config.depositFee === 'normal') {
		return handleWithNormal(min, fee, currency);
	}

	//	min_Deposit*100/(100-fee_Deposit)
	return handleWithPercent(min, fee, currency);
};

export const getMinDeposit = (min: number, fee: number) => {
	if (fee < 1) {
		const min_deposit_amount = Number(fee * min + min).toFixed(4);
		return Number(min_deposit_amount);
	}
	return Number(plus(min, fee));
};
