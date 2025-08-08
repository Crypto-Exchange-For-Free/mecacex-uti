export const getTabName = (blockchainKey: string) => {
	const tabNames = [
		{
			name: 'BITCOIN',
			blockchain_key: 'btc-main',
		},
		{
			name: 'DOGECOIN',
			blockchain_key: 'doge-main',
		},
		{
			name: 'LITECOIN',
			blockchain_key: 'lite-main',
		},
		{
			name: 'WAVECOIN',
			blockchain_key: 'wave-main',
		},
		{
			name: 'DASHCOIN',
			blockchain_key: 'dash-main',
		},
		{
			name: 'XLM',
			blockchain_key: 'xlm-main',
		},
		{
			name: 'ERC20-T',
			blockchain_key: 'eth-testnet',
		},
		{
			name: 'TRON20-T',
			blockchain_key: 'tron-test',
		},
		{
			name: 'BEP20-T',
			blockchain_key: 'bsc-testnet',
		},
		{
			name: 'ERC20',
			blockchain_key: 'eth-main',
		},
		{
			name: 'TRC20',
			blockchain_key: 'trx-main',
		},
		{
			name: 'BEP20',
			blockchain_key: 'bsc-main',
		},
		{
			name: 'PI CHAIN',
			blockchain_key: 'pi-main',
		},
		{
			name: 'NEXA COIN',
			blockchain_key: 'nexa-main',
		},
		{
			name: 'RAVEN COIN',
			blockchain_key: 'rvn-main',
		},
		{
			name: 'AVES CHAIN',
			blockchain_key: 'aves-main',
		},
		{
			name: 'FLORA CHAIN',
			blockchain_key: 'flr-main',
		},
		{
			name: 'MVC',
			blockchain_key: 'mvc-main',
		},
		{
			name: 'GRAMS COIN',
			blockchain_key: 'grams-main',
		},
		{
			name: 'POLYGON',
			blockchain_key: 'matic-main',
		},
		{
			name: 'MONERO',
			blockchain_key: 'xmr-main',
		},
		{
			name: 'CELO',
			blockchain_key: 'celo-main',
		},
		{
			name: 'Arbitrum',
			blockchain_key: 'arb-main',
		},
		{
			name: 'Bitnet',
			blockchain_key: 'btn-main',
		},
	];
	const foundTab = tabNames.find(tabName => tabName.blockchain_key.toLowerCase() === blockchainKey.toLowerCase());

	return foundTab ? foundTab.name : 'Mainnet';
};
