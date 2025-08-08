// tslint:disable-next-line
import { API, RequestOptions } from 'api';
import { getCsrfToken } from 'helpers';
import { call, put } from 'redux-saga/effects';
import {
	allChildCurrenciesData,
	allChildCurrenciesError,
	blockChainMapData,
	blockChainMapError,
	BlockChainMapFetch,
	WalletsAddressFetch,
	walletsChildCurrenciesData,
	walletsChildCurrenciesError,
} from '../actions';
import { ChildCurrency, WalletAPIResponse } from '../types';

const createOptions = (csrfToken?: string): RequestOptions => {
	return { apiVersion: 'wallet', headers: { 'X-CSRF-Token': csrfToken } };
};

export function* childCurrenciesSaga(action: WalletsAddressFetch) {
	try {
		const res: WalletAPIResponse<ChildCurrency[]> = yield call(
			API.get(createOptions(getCsrfToken())),
			`/public/wallet/relation-currency/fetch-child-currencies?currency=${action.payload.currency}`,
		);
		yield put(
			walletsChildCurrenciesData({
				payload: res.data,
				loading: false,
			}),
		);
	} catch (error) {
		yield put(walletsChildCurrenciesError(error));
	}
}

export function* allChildCurrenciesSaga(action: WalletsAddressFetch) {
	try {
		const res: WalletAPIResponse<ChildCurrency[]> = yield call(
			API.get(createOptions(getCsrfToken())),
			`/public/wallet/relation-currency/fetch-all-child-currencies`,
		);
		yield put(
			allChildCurrenciesData({
				payload: res.data,
				loading: false,
			}),
		);
	} catch (error) {
		yield put(allChildCurrenciesError(error));
	}
}

export function* fetchBlockChainMap(action: BlockChainMapFetch) {
    try {
        const currencies = action.payload.currencies; 
        const results: { [blockchain_key: string]: string } = {};
        for (const currency of currencies) {
            const res: WalletAPIResponse<ChildCurrency[]> = yield call(
                API.get(createOptions(getCsrfToken())),
                `/public/wallet/relation-currency/fetch-child-currencies?currency=${currency}`
            );

            res.data.forEach((childCurrency) => {
                results[childCurrency.blockchain_key] = childCurrency.blockchain_name;
            });
        }
        yield put(blockChainMapData({
            payload: results,
			loading: false
        }));
    } catch (error) {
        yield put(blockChainMapError(error));
    }
}