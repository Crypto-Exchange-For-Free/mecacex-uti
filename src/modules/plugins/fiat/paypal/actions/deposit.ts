import { PaypalDepositHistoryState, PaypalLatestDepositState } from '..';
import {
	PAYPAL_DEPOSIT_CREATE,
	PAYPAL_DEPOSIT_DATA,
	PAYPAL_DEPOSIT_HISTORY_DATA,
	PAYPAL_DEPOSIT_HISTORY_GET,
	PAYPAL_DEPOSIT_LATEST_DATA,
	PAYPAL_DEPOSIT_LATEST_GET,
	PAYPAL_DEPOSIT_UPDATE_TRANSACTION_ID,
} from '../constants';
import { PaypalDepositState } from '../types';

export interface PaypalDepositCreate {
	type: typeof PAYPAL_DEPOSIT_CREATE;
	payload: {
		amount: number;
	};
}

export interface PaypalDepositUpdateTransactionID {
	type: typeof PAYPAL_DEPOSIT_UPDATE_TRANSACTION_ID;
	payload: {
		depositId: string;
		paypalTransactionId: string;
	};
}

export interface PaypalDepositData {
	type: typeof PAYPAL_DEPOSIT_DATA;
	payload: PaypalDepositState;
}

export interface PaypalLatestDepositGet {
	type: typeof PAYPAL_DEPOSIT_LATEST_GET;
	payload: {
		currency_id: string;
	};
}
export interface PaypalLatestDepositData {
	type: typeof PAYPAL_DEPOSIT_LATEST_DATA;
	payload: PaypalLatestDepositState;
}

export interface PaypalDepositHistoryGet {
	type: typeof PAYPAL_DEPOSIT_HISTORY_GET;
	payload: {
		limit: number;
	};
}

export interface PaypalDepositHistoryData {
	type: typeof PAYPAL_DEPOSIT_HISTORY_DATA;
	payload: PaypalDepositHistoryState;
}

export type PaypalDepositAction = PaypalDepositCreate | PaypalDepositData | PaypalDepositUpdateTransactionID;
export type PaypalLatestDepositAction = PaypalLatestDepositGet | PaypalLatestDepositData;
export type PaypalDepositHistoryAction = PaypalDepositHistoryGet | PaypalDepositHistoryData;

export const createPaypalDeposit = (payload: PaypalDepositCreate['payload']): PaypalDepositCreate => ({
	type: PAYPAL_DEPOSIT_CREATE,
	payload,
});

export const paypalDepositData = (payload: PaypalDepositData['payload']): PaypalDepositData => ({
	type: PAYPAL_DEPOSIT_DATA,
	payload,
});

export const getLatestPaypalDeposit = () => ({
	type: PAYPAL_DEPOSIT_LATEST_GET,
});

export const latestPaypalDepositData = (payload: PaypalLatestDepositData['payload']): PaypalLatestDepositData => ({
	type: PAYPAL_DEPOSIT_LATEST_DATA,
	payload,
});
export const getPaypalDepositHistory = (payload: PaypalDepositHistoryGet['payload']): PaypalDepositHistoryGet => ({
	type: PAYPAL_DEPOSIT_HISTORY_GET,
	payload,
});

export const paypalDepositHistoryData = (payload: PaypalDepositHistoryData['payload']): PaypalDepositHistoryData => ({
	type: PAYPAL_DEPOSIT_HISTORY_DATA,
	payload,
});

export const updatePaypalDepositTransactionID = (
	payload: PaypalDepositUpdateTransactionID['payload'],
): PaypalDepositUpdateTransactionID => ({
	type: PAYPAL_DEPOSIT_UPDATE_TRANSACTION_ID,
	payload,
});
