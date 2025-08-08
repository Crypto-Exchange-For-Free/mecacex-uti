import { useSelector } from 'react-redux';
import { selectCurrencies } from 'modules';
import DecimalJS from 'decimal.js';
export const useGetPriceCurrency = () => {
    const currencies = useSelector(selectCurrencies);

    const getPriceCurrency = (currencyId: string) => {
        const currency = currencies.find(_currency => _currency.id === currencyId.toLowerCase());
        if (!currency) {
            return 0;
        }

        return new DecimalJS(currency.price).toFixed(currency.precision);
    };

    return { getPriceCurrency };
};
