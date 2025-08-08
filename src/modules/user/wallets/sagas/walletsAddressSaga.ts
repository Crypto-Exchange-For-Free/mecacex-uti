// tslint:disable-next-line
import { call, put, delay } from 'redux-saga/effects';
import { API, RequestOptions } from '../../../../api';
import { walletsAddressData, walletsAddressError, WalletsAddressFetch } from '../actions';
import _isNil from 'lodash/isNil';

const walletsAddressOptions: RequestOptions = {
    apiVersion: 'peatio',
};

export function* walletsAddressSaga(action: WalletsAddressFetch) {
    const currency = action.payload.currency.toLocaleLowerCase();
    const { retry = true } = action.payload;

    try {
        const url = `/account/deposit_address/${currency}`;
        let count = 0;
        let addressData: string | null = null;

        do {
            if (count > 0) yield delay(3000);
            const { address } = yield call(API.get(walletsAddressOptions), url);
            addressData = address;
            count++;
        } while (_isNil(addressData) && retry);

        yield put(
            walletsAddressData({
                address: addressData!,
                currency,
            }),
        );
    } catch (error) {
        yield put(
            walletsAddressData({
                address: '',
                currency: currency,
            }),
        );
        yield put(walletsAddressError(error));
    }
}
