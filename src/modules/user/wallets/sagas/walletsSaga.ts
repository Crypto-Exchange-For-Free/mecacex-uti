// tslint:disable-next-line
import { call, put } from 'redux-saga/effects';
import { API, RequestOptions } from '../../../../api';
import { walletsData, walletsError } from '../actions';

const walletsOptions: RequestOptions = {
	apiVersion: 'peatio',
};

const currenciesOptions: RequestOptions = {
	apiVersion: 'peatio',
};

export function* walletsSaga() {
	try {
		const accounts = yield call(API.get(walletsOptions), '/account/balances?limit=1000');
		const currencies = yield call(API.get(currenciesOptions), '/public/currencies?limit=1000');
		const accountsByCurrencies = currencies.map(currency => {
			let walletInfo = accounts.find(wallet => wallet.currency === currency.id);

			if (!walletInfo) {
				walletInfo = {
					currency: currency.id,
				};
			}

			return {
				...walletInfo,
				name: currency.name,
				explorerTransaction: currency!.explorer_transaction,
				explorerAddress: currency!.explorer_address,
				fee: currency!.withdraw_fee,
				type: currency!.type,
				fixed: currency!.precision,
				iconUrl: currency.icon_url,
				depositAddress: walletInfo?.deposit_address?.address,
			};
		});

		yield put(walletsData(accountsByCurrencies));
	} catch (error) {
		yield put(walletsError(error));
	}
}
