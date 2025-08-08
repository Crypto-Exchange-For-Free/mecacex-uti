import { Wallet } from "modules";
export const getBlockchainLink = ( txid: string, currencyInfo: Wallet | undefined ,rid?: string) => {
    if (currencyInfo) {
        if (txid && currencyInfo.explorerTransaction) {
            return currencyInfo.explorerTransaction.replace('#{txid}', txid);
        }
        if (rid && currencyInfo.explorerAddress) {
            return currencyInfo.explorerAddress.replace('#{address}', rid);
        }
    }
    return '';
};