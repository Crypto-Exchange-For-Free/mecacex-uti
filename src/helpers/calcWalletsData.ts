import { ChildCurrency, Wallet } from 'modules';
import { preciseData } from './preciseNumber';

export const calcWalletsData = (wallets: Wallet[], allChildCurrencies: ChildCurrency[], precision = 6) => {
	const currencyDict: Record<string, Wallet> = {};

	for (const wallet of wallets) {
		currencyDict[wallet.currency] = wallet;
	}

	const data = wallets.map(wallet => {
		const { currency, balance, locked } = wallet;
		let totalBalance = Number(balance) || 0;
		let totalLocked = Number(locked) || 0;

		for (const childCurrency of allChildCurrencies) {
			if (currency === childCurrency.parent_id) {
				const childWallet = currencyDict[childCurrency.id];
				totalBalance += Number(childWallet?.balance) || 0;
				totalLocked += Number(childWallet?.locked) || 0;
			}
		}

		const total = preciseData(totalBalance + totalLocked, precision).toString();
		const formattedBalance = preciseData(totalBalance, precision).toString();
		const formattedLocked = preciseData(totalLocked, precision).toString();

		return {
			...wallet,
			total,
			balance: formattedBalance,
			locked: formattedLocked,
		};
	});

	return data;
};
