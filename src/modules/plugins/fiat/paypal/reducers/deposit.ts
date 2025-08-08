import { PaypalDepositHistoryAction, PaypalDepositHistoryState } from '..';
import { PaypalDepositAction, PaypalLatestDepositAction } from '../actions/deposit';

import {
	PAYPAL_DEPOSIT_CREATE,
	PAYPAL_DEPOSIT_DATA,
	PAYPAL_DEPOSIT_HISTORY_DATA,
	PAYPAL_DEPOSIT_HISTORY_GET,
	PAYPAL_DEPOSIT_LATEST_DATA,
	PAYPAL_DEPOSIT_LATEST_GET,
	PAYPAL_DEPOSIT_UPDATE_TRANSACTION_ID,
} from '../constants';
import { PaypalDepositState, PaypalLatestDepositState } from '../types';

export const initialVerifyAaccount: PaypalDepositState = {
	payload: {},
	loading: false,
};
export const initialPaypalLatestDeposit: PaypalLatestDepositState = {
	payload: {},
	loading: false,
};
export const initialPaypalDepositHistory: PaypalDepositHistoryState = {
	payload: [],
	loading: false,
};

export const paypalDepositReducer = (state = initialVerifyAaccount, action: PaypalDepositAction): PaypalDepositState => {
	switch (action.type) {
		case PAYPAL_DEPOSIT_CREATE:
			return {
				...state,
				loading: true,
			};
		case PAYPAL_DEPOSIT_UPDATE_TRANSACTION_ID:
			return {
				...state,
				loading: true,
			};
		case PAYPAL_DEPOSIT_DATA:
			const { payload, loading } = action.payload;

			return {
				...state,
				payload: payload,
				loading: loading,
			};

		default:
			return state;
	}
};

export const paypalLatestDepositReducer = (
	state = initialPaypalLatestDeposit,
	action: PaypalLatestDepositAction,
): PaypalLatestDepositState => {
	switch (action.type) {
		case PAYPAL_DEPOSIT_LATEST_GET:
			return {
				...state,
				loading: true,
			};
		case PAYPAL_DEPOSIT_LATEST_DATA:
			const { payload, loading } = action.payload;

			return {
				...state,
				payload: payload,
				loading: loading,
			};

		default:
			return state;
	}
};

export const paypalDepositHistoryReducer = (
	state = initialPaypalDepositHistory,
	action: PaypalDepositHistoryAction,
): PaypalDepositHistoryState => {
	switch (action.type) {
		case PAYPAL_DEPOSIT_HISTORY_GET:
			return {
				...state,
				loading: true,
			};
		case PAYPAL_DEPOSIT_HISTORY_DATA:
			const { payload, loading } = action.payload;

			return {
				...state,
				payload: payload,
				loading: loading,
			};

		default:
			return state;
	}
};
