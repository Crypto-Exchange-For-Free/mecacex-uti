import { CommonState } from '../../types';

export interface Wallet {
	total?: string;
	balance?: string;
	currency: string;
	name: string;
	type: 'fiat' | 'coin';
	fee: number;
	address?: string;
	locked?: string;
	explorerTransaction: string;
	explorerAddress: string;
	fixed: number;
	iconUrl?: string;
	depositAddress?: string;
}

export interface WalletAddress {
	address: string;
	currency: string;
}

export interface WalletWithdrawCCY {
	uid: string;
	fee: string;
	amount: string;
	currency: string;
	otp: string;
	beneficiary_id: string;
}

export interface WalletWithdrawFiat {
	amount: string;
	currency: string;
	currency_type: string;
	otp: string;
	beneficiary_id: string;
}

export interface AccountInterface {
	currency: string;
	balance?: string;
	locked?: string;
}

export interface Options {
	gas_limit: number;
	gas_price: number;
	erc20_contract_address: string;
}

export interface ChildCurrency {
	id: string;
	parent_id: string;
	name: string;
	description: any;
	homepage: any;
	price: string;
	blockchain_key: string;
	explorer_transaction: string;
	explorer_address: string;
	type: string;
	deposit_enabled: boolean;
	withdrawal_enabled: boolean;
	deposit_fee: string;
	min_deposit_amount: string;
	withdraw_fee: string;
	min_withdraw_amount: string;
	withdraw_limit_24h: string;
	withdraw_limit_72h: string;
	base_factor: number;
	precision: number;
	position: number;
	icon_url: string;
	min_confirmations: number;
	blockchain_name: string;
}

export interface ChildCurrenciesState extends CommonState {
	payload: ChildCurrency[];
	loading: boolean;
}

export interface WithdrawLimit {
	isLimitWithdraw: boolean;
}

export interface WalletsWithdrawLimitState extends CommonState {
	payload: WithdrawLimit;
	loading: boolean;
}

export interface WalletAPIResponse<T> {
	data: T;
	cached: boolean;
	timestamp: number;
}


export interface BlockChainMap {
	[blockchain_key: string]: string;
}

export interface BlockChainMapState extends CommonState {
	payload: BlockChainMap;
	loading: boolean;
}