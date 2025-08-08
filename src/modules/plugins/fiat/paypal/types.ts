import { CommonState } from '../../../types';

export enum PaypalType {
	Paypal = 'paypal',
}
export interface PaypalLatestDeposit {
	id?: string;
	paypalTransactionId?: string;
	amount?: number;
	depositFee?: number;
	status?: 0 | 1 | 2 | 3;
	createdAt?: Date;
}
export interface PaypalDepositState extends CommonState {
	payload: PaypalLatestDeposit;
	loading: boolean;
}

export interface PaypalLatestDepositState extends CommonState {
	payload: PaypalLatestDeposit;
	loading: boolean;
}

export interface PaypalDepositHistory {
	id: string;
	paypalTransactionId: string;
	amount: number;
	depositFee: number;
	status: 0 | 1 | 2 | 3;
	createdAt: Date;
}

export interface PaypalDepositHistoryState extends CommonState {
	payload: PaypalDepositHistory[];
	loading: boolean;
}

// Withdraw
export interface PaypalWithdrawHistory {
	amount: string;
	fee: string;
	email: string;
	txid: string;
	aasmState: string;
	createdAt: Date;
}
export interface PaypalWithdrawHistoryState extends CommonState {
	payload: PaypalWithdrawHistory[];
	loading: boolean;
}
