import { Currency } from "modules";

export const getCurrencyPrecision = (currencies: Currency[], currencyId: string)=>{
    const currencyInfo =  currencies.find(currency =>currency.id ===  currencyId?.toLowerCase());
    return currencyInfo ? currencyInfo.precision : 6
}
 