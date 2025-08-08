import { capitalize } from 'lodash';
import { Currency } from 'modules';
import React from 'react';

export function WalletSelectCurrencyInfo(currency: Currency) {
    return (
        <div className="wallet-select-currency-info">
            <img src={currency.icon_url} alt="image" className="wallet-select-currency-info__icon" />
            <div className="wallet-select-currency-info__id">
                {currency.id.toUpperCase()}
            </div>
            <div className="wallet-select-currency-info__name">
                {capitalize(currency.name.toLowerCase())}
            </div>
        </div>
    )
}