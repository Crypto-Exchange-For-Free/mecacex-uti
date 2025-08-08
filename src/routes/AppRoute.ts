import { History } from 'history';
import { Market, setCurrentMarket } from 'modules';
import { store } from 'store';
declare const history: History;
type PushParams = Parameters<typeof history.push>;

export class AppRouter {
    home = '/';
    marketBaseURL = '/market';
    //trading desktop screen
    marketURL = '/market/:market?';
    login = '/login';
    assets = '/assets';
    twoFactorURL = '/profile?action=2fa';
    walletHistoryURL = '/wallets/history';
    historyURL = '/history';
    register = '/register';
    desktopDepositURL = '/wallets/deposit/coin';
    desktopWithdrawURL = '/wallets/withdraw/coin';
    announcementURL = '/news';
    announcementDetailURL = `${this.announcementURL}/detail`;
    profileURL = '/profile';
    depositCoin = 'wallets/deposit/coin';
    listing = '/listing';
    referral = '/referral';
    preSaleUrl = '/presale';
    competitionUrl = '/competitions';
    preSaleDetailUrl = `${this.preSaleUrl}/detail`;
    preSaleHistoryUrl = `${this.preSaleUrl}/history`;
    
    private history: History | null = null;

    initialize(history: History) {
        this.history = history;
    }

    get defaultMarket() {
        return `${this.marketBaseURL}/BTCUSDT`;
    }

    navigate = (...args: PushParams) => {
        this.history?.push(...args);
    };

    redirectToTrading(market: Market | string, isMobile: boolean = false) {
        const markets = store.getState().public.markets.list;

        const currentMarket: Market | undefined = markets?.find(item => {
            if (typeof market === 'string') {
                return item.id.toLowerCase() === market.toLowerCase();
            }
            return item.id.toLowerCase() === market.id.toLowerCase();
        });

        if (isMobile) {
            return this.navigate(`trading/${currentMarket?.id}`);
        }

        if (currentMarket) {
            store.dispatch(setCurrentMarket(currentMarket));
            const marketId = `${currentMarket.base_unit}${currentMarket.quote_unit}`.toUpperCase();
            this.history?.push(`${this.marketBaseURL}/${marketId}`);
        }
    }
    redirectToEnable2Fa(otp: boolean) {
        this.history?.push(`${this.twoFactorURL}`, { enable2fa: !otp });
    }
    redirectToHistory() {
        this.history?.push(`${this.historyURL}`);
    }
    redirectToDesktopWithdraw(currencyId: string) {
        this.history?.push(`${this.desktopWithdrawURL}/${currencyId}`);
    }
    redirectToDesktopDeposit(currencyId: string) {
        this.history?.push(`${this.desktopDepositURL}/${currencyId}`);
    }
    redirectToWalletHistory() {
        this.history?.push(`${this.walletHistoryURL}`);
    }
    redirectToMobileDeposit(currencyId: string) {
        this.history?.push(`/wallets/${currencyId}/deposit`);
    }
    redirectToMobileWithdraw(currencyId: string) {
        this.history?.push(`/wallets/${currencyId}/withdraw`);
    }
    redirectToProfile() {
        this.history?.push(this.profileURL);
    }
    redirectTo(url: string) {
        this.history?.push(url);
    }

    getPreSaleDetailUrl(id: string) {
        return `${this.preSaleDetailUrl}/${id}`;
    }

    getPreSaleHistoryUrl(id: string) {
        return `${this.preSaleHistoryUrl}/${id}`;
    }
    
}
const appRouter = new AppRouter();
export default appRouter;
