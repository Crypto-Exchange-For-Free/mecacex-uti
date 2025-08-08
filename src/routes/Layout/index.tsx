import { minutesUntilAutoLogout, sessionCheckInterval /* showLanding */ } from 'api';
import { NewModal } from 'components';
import { WalletsFetch } from 'containers';
import { setDocumentTitle, toggleColorTheme } from 'helpers';
import {
    AirdropCoinListMobileScreen,
    ListingSubmitMobile,
    MobileCoinList,
    MobileCoinListDetail,
    OurTeamMobileScreen,
    OurTeamProfileMobileScreen,
} from 'mobile/plugins';
import { MobileTransactionsScreen } from 'mobile/plugins/Transactions';
import {
    CustomizationDataInterface,
    Market,
    RootState,
    User,
    configsFetch,
    customizationFetch,
    logoutFetch,
    selectConfigsLoading,
    selectConfigsSuccess,
    selectCurrentColorTheme,
    selectCurrentMarket,
    selectCustomizationData,
    selectMobileDeviceState,
    selectPlatformAccessStatus,
    selectUserFetching,
    selectUserInfo,
    selectUserLoggedIn,
    toggleChartRebuild,
    userFetch,
    walletsReset,
} from 'modules';
import { AirdropCoinListScreen } from 'plugins/AirdropCoin';
import { SubmitAssetsScreen } from 'plugins/Listing/screens/SubmitAssetsScreen';
import { SuccessSubmitScreen } from 'plugins/Listing/screens/SuccessSubmit';
import { TransactionListScreen } from 'plugins/Transactions';
import { VoteScreen } from 'plugins/Vote';
import * as React from 'react';
import { Button } from 'react-bootstrap';
import { isMobile } from 'react-device-detect';
import { injectIntl } from 'react-intl';
import { MapDispatchToProps, MapStateToProps, connect } from 'react-redux';
import { Route, RouterProps, Switch } from 'react-router';
import { Redirect, withRouter } from 'react-router-dom';
import { compose } from 'redux';
import { KeyLanguage } from 'translations';
import { IntlProps } from '../../index';
import {
    ChangeForgottenPasswordMobileScreen,
    ConfirmMobileScreen,
    DepositMobileScreen,
    EmailVerificationMobileScreen,
    HomePageScreenMobile,
    NewForgotPasswordScreen,
    NewMarketsScreenMobile,
    NewSignInMobileScreen,
    NewSignUpMobileScreen,
    NewWalletDetail,
    NewWalletHistoryMobileScreen,
    NewWalletsMobileScreen,
    OrdersMobileScreen,
    ProfileAccountActivityMobileScreen,
    ProfileApiKeysMobileScreen,
    ProfileAuthMobileScreen,
    ProfileChangePasswordMobileScreen,
    ProfileLanguageMobileScreen,
    ProfileMobileScreen,
    ProfileThemeMobileScreen,
    ProfileVerificationMobileScreen,
    WithdrawMobileScreen,
} from '../../mobile/screens';
import {
    AssetsFeeScreen,
    ChangeForgottenPasswordScreen,
    ConfirmScreen,
    EmailVerificationScreen,
    ForgotPasswordScreen,
    HistoryScreen,
    LogInScreen,
    MagicLink,
    MaintenanceScreen,
    OrdersTabScreen,
    ProfileScreen,
    ReferralScreen,
    RegisterScreen,
    RestrictedScreen,
    TradingScreen,
    VerificationScreen,
    WithdrawScreen,
} from '../../screens';

import { LoadingGif } from 'components/LoadingGif';
import { AnnouncementMobileDetail } from 'mobile/plugins/Announcement';
import { MobilePersonalVerify } from 'mobile/plugins/KYC/screens';
import { HomepageScreen } from 'screens/HomepageScreen';
import { WalletScreen } from 'screens/WalletScreen';
// import { ComingSoonScreen } from 'screens/ComingSoonScreen';
// import { EventDetailScreen } from 'plugins/Events/screens';
import { AnnouncementMobileScreen } from 'mobile/plugins/Announcement/screens/AnnouncementMobileList';
import { MobileFiatDepositHistoryScreen } from 'mobile/plugins/Fiat/MobileFiatDepositHistoryScreen';
import { MobileFiatDepositScreen } from 'mobile/plugins/Fiat/MobileFiatDepositScreen';
import { MobileFiatWithdrawHistoryScreen } from 'mobile/plugins/Fiat/MobileFiatWithdrawHistoryScreen';
import { MobileFiatWithdrawScreen } from 'mobile/plugins/Fiat/MobileFiatWithdrawScreen';
import { MobileComingSoonScreen } from 'mobile/screens/ComingSoon';
import MobileAssetFee from 'mobile/screens/MobileAssetFee';
import MobileTradingScreen from 'mobile/screens/TradingScreen';
import { rangerConnectFetch } from 'modules/public/ranger';
import { RangerState } from 'modules/public/ranger/reducer';
import { selectRanger } from 'modules/public/ranger/selectors';
import { AnnouncementDetailScreen } from 'plugins/Announcement/Detail';
import { AnnouncementScreen } from 'plugins/Announcement/List';
import { CoinList, CoinListDetail } from 'plugins/CoinList';
import { ComingSoonScreen } from 'plugins/ComingSoon';
import { FiatDepositScreen } from 'plugins/Fiat/FiatDepositScreen';
import { FiatWithdrawScreen } from 'plugins/Fiat/FiatWithdrawScreen';
import NewVerifyAccount from 'plugins/KYC/screens/NewVerifyAccount';
import { OurTeamProfileScreen, OurTeamScreen } from 'plugins/OurTeam';
import appRouter, { AppRouter } from 'routes/AppRoute';
import DepositScreen from 'screens/DepositScreen/DepositScreen';
import MarketListScreen from 'screens/MarketListScreen';
import TransactionDeposit from 'screens/Transaction/TransactionDeposit';
import TransactionWithdraw from 'screens/Transaction/TransactionWithdraw';
import ListingSubmit from 'plugins/ListingSubmit';
import { ReferralMobileScreen } from 'mobile/plugins/Referral';
import LaunchpadScreen from 'plugins/Launchpad/screens/List';
import LaunchpadDetailScreen from 'plugins/Launchpad/screens/Detail';
import LaunchpadMobileScreen from 'mobile/plugins/Launchpad/screens/List';
import LaunchpadDetailMobileScreen from 'mobile/plugins/Launchpad/screens/Detail';
import { AssetsLayout } from 'routes/AssetsLayout';
import { CompetitionDetailScreen } from 'plugins/Competition/screens/CompetitionDetail/CompetitionDetail';
import { MobileCompetitionListScreen } from 'mobile/plugins/Competition/screens/CompetitionList/CompetitionListScreen';
import { MobileCompetitionDetailScreen } from 'mobile/plugins/Competition/screens/CompetitonDetail/CompetitionDetail';
import { CompetitionListScreen } from 'plugins/Competition/screens/CompetitionList/CompetitionListScreen';
import { MobileEarnAssetsScreen } from 'mobile/screens/MobileEarnAssetsScreen/MobileEarnAssetsScreen';

interface ReduxProps {
    colorTheme: string;
    currentMarket?: Market;
    customization?: CustomizationDataInterface;
    user: User;
    isLoggedIn: boolean;
    isMobileDevice: boolean;
    userLoading?: boolean;
    platformAccessStatus: string;
    configsLoading: boolean;
    configsSuccess: boolean;
    rangerState: RangerState;
}

interface DispatchProps {
    fetchConfigs: typeof configsFetch;
    fetchCustomization: typeof customizationFetch;
    logout: typeof logoutFetch;
    userFetch: typeof userFetch;
    rangerConnect: typeof rangerConnectFetch;
    walletsReset: typeof walletsReset;
}

interface LocationProps extends RouterProps {
    location: {
        pathname: string;
    };
}

interface LayoutState {
    isShownExpSessionModal: boolean;
}

interface OwnProps {
    toggleChartRebuild: typeof toggleChartRebuild;
}

export type LayoutProps = ReduxProps & DispatchProps & LocationProps & IntlProps & OwnProps;

const renderLoader = () => (
    <div className='pg-loader-container'>
        <LoadingGif />
    </div>
);

const STORE_KEY = 'lastAction';

//tslint:disable-next-line no-any
export const PrivateRoute: React.FunctionComponent<any> = ({
    component: CustomComponent,
    loading,
    title,
    isLogged,
    ...rest
}) => {
    if (loading) {
        return renderLoader();
    }

    const renderCustomerComponent = props => <CustomComponent {...props} />;
    setDocumentTitle(title);
    if (isLogged) {
        return <Route {...rest} render={renderCustomerComponent} />;
    }

    return (
        <Route {...rest}>
            <Redirect to={'/login'} />
        </Route>
    );
};

//tslint:disable-next-line no-any
const PublicRoute: React.FunctionComponent<any> = ({
    component: CustomComponent,
    loading,
    title,
    isLogged,
    ...rest
}) => {
    if (loading) {
        return renderLoader();
    }
    if (isLogged) {
        return (
            <Route {...rest}>
                <Redirect to={'/wallets'} />
            </Route>
        );
    }

    const renderCustomerComponent = props => <CustomComponent {...props} />;
    title && setDocumentTitle(title);
    return <Route {...rest} render={renderCustomerComponent} />;
};

class LayoutComponent extends React.Component<LayoutProps, LayoutState> {
    public static eventsListen = [
        'click',
        'keydown',
        'scroll',
        'resize',
        'mousemove',
        'TabSelect',
        'TabHide',
    ];

    public timer;
    public walletsFetchInterval;

    constructor(props: LayoutProps) {
        super(props);
        this.initListener();

        this.state = {
            isShownExpSessionModal: false,
        };
    }

    public componentDidMount() {
        const { rangerState, isLoggedIn } = this.props;
        // console.clear();
        this.props.fetchConfigs();
        this.props.userFetch();
        this.initInterval();
        this.check();
        appRouter.initialize(this.props.history);

        if (!rangerState.connected) {
            this.props.rangerConnect({ withAuth: isLoggedIn });
        }
    }

    public componentDidUpdate(prevProps: LayoutProps) {
        const {
            isMobileDevice,
            customization,
            isLoggedIn,
            history,
            userLoading,
            rangerState,
        } = this.props;

        //scroll top mobile
        if (
            isMobileDevice &&
            (this.props.location.pathname === '/' ||
                !prevProps.location.pathname.includes(this.props.location.pathname))
        ) {
            window.scrollTo(0, 0);
        }

        if (!isLoggedIn && prevProps.isLoggedIn && !userLoading) {
            this.props.walletsReset();
            if (!history.location.pathname.includes(appRouter.marketURL)) {
                history.push(appRouter.defaultMarket);
            }
        }

        if (customization && customization !== prevProps.customization) {
            this.handleApplyCustomization(customization);
        }

        if (
            isLoggedIn !== prevProps.isLoggedIn ||
            (!rangerState.connected && prevProps.rangerState.connected)
        ) {
            // console.log('isLoggedIn !== prevProps.isLoggedIn ranger runned', isLoggedIn);
            this.props.rangerConnect({ withAuth: isLoggedIn });
        }

        if (this.props.history !== prevProps.history) {
            appRouter.initialize(this.props.history);
        }

        document
            .getElementsByTagName('body')[0]
            .setAttribute('device', isMobileDevice ? 'mobile' : 'desktop');
    }

    public componentWillUnmount() {
        for (const type of LayoutComponent.eventsListen) {
            document.body.removeEventListener(type, this.reset);
        }
        clearInterval(this.timer);
        clearInterval(this.walletsFetchInterval);
    }

    public translate = (key: KeyLanguage) => this.props.intl.formatMessage({ id: key });

    public render() {
        const {
            colorTheme,
            isLoggedIn,
            isMobileDevice,
            userLoading,
            location,
            configsLoading,
            platformAccessStatus,
        } = this.props;
        const tradingCls = location.pathname.includes(appRouter.marketBaseURL)
            ? 'trading-layout'
            : '';
        toggleColorTheme(colorTheme);

        if (configsLoading && !platformAccessStatus.length) {
            return renderLoader();
        }

        if (isMobileDevice || isMobile) {
            return (
                <div className={'container-fluid pg-layout pg-layout--mobile'}>
                    <Switch>
                        <PublicRoute path='/' exact component={HomePageScreenMobile} />
                        <PublicRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/login'
                            component={NewSignInMobileScreen}
                        />
                        <PublicRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/register'
                            component={NewSignUpMobileScreen}
                        />

                        <PublicRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/forgot_password'
                            component={NewForgotPasswordScreen}
                        />
                        <PublicRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            exact
                            path='/accounts/password_reset'
                            component={ChangeForgottenPasswordMobileScreen}
                        />
                        <PublicRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            exact
                            path='/accounts/confirmation'
                            component={VerificationScreen}
                        />
                        <PublicRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/email-verification'
                            component={EmailVerificationMobileScreen}
                        />
                        <PublicRoute
                            path='/trading/:market?'
                            exact
                            component={MobileTradingScreen}
                        />
                        <PublicRoute path='/markets' component={NewMarketsScreenMobile} />
                        {/* <PublicRoute
                            path='/competition'
                            exact
                            component={MobileCompetitionListingScreen}
                        />
                        <PublicRoute
                            path='/competition/:competition_id'
                            component={MobileCompetitionDetailScreen}
                        /> */}
                        {/* <PublicRoute path='/ieo' exact component={IEOListMobileScreen} />
                        <PublicRoute
                            path='/ieo/detail/:ieo_id'
                            exact
                            component={IEODetailMobileScreen}
                        /> */}
                        {/* <PublicRoute
                            path='/invest-pool'
                            exact
                            component={StakingListMobileScreen}
                        /> */}
                        {/* <PublicRoute
                            path='/invest-pool/detail/:stake_id'
                            component={StakingDetailMobileScreen}
                        /> */}
                        <PublicRoute path='/vote' component={VoteScreen} />
                        {/* new feature */}
                        {/* <PublicRoute path="/event/detail" component={EventDetailMobileScreen}></PublicRoute> */}

                        <PublicRoute path='/airdrops' component={AirdropCoinListMobileScreen} />
                        {/* <PublicRoute path='/promotion' exact component={PromotionScreen} /> */}
                        {/* <PublicRoute
                            path='/promotion/detail/:promotion_id'
                            exact
                            component={PromotionDetailScreen}
                        /> */}
                        <PublicRoute
                            path='/transactions'
                            exact
                            component={MobileTransactionsScreen}
                        />
                        <PublicRoute
                            path={appRouter.announcementURL}
                            exact
                            component={AnnouncementMobileScreen}
                            title={this.translate('page.profile.Announcements.title')}
                        />
                        <PublicRoute
                            path={`${appRouter.announcementDetailURL}/:id`}
                            exact
                            component={AnnouncementMobileDetail}
                        />
                        <PublicRoute path='/meca-team' exact component={OurTeamMobileScreen} />
                        {/* <PublicRoute
                            path='/our-team/profile/:id'
                            exact
                            component={OurTeamProfileMobileScreen}
                        /> */}
                        <PublicRoute path='/coin-list' exact component={MobileCoinList} />
                        <PublicRoute
                            path='/coin-list/detail/:currencyId'
                            exact
                            component={MobileCoinListDetail}
                        />
                        <PublicRoute path='/listing' exact component={ListingSubmitMobile} />
                        <PublicRoute
                            path={appRouter.referral}
                            exact
                            component={ReferralMobileScreen}
                        />
                        <PublicRoute
                            loading={userLoading}
                            path={appRouter.preSaleUrl}
                            exact
                            component={LaunchpadMobileScreen}
                            title={'Presale'}
                        />
                        <PublicRoute
                            loading={userLoading}
                            path={`${appRouter.preSaleDetailUrl}/:id`}
                            exact
                            component={LaunchpadDetailMobileScreen}
                            title={'LaunchpadDetail'}
                        />
                        {/* new feature */}
                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/wallets/:currency/detail'
                            component={NewWalletDetail}
                        />
                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/confirm'
                            component={ConfirmMobileScreen}
                        />
                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            exact
                            path='/wallets'
                            component={NewWalletsMobileScreen}
                        />
                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/wallets/history/fiat/deposit/:currencyId'
                            component={MobileFiatDepositHistoryScreen}
                        />
                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/wallets/history/fiat/withdraw/:currencyId'
                            component={MobileFiatWithdrawHistoryScreen}
                        />

                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/wallets/history'
                            component={NewWalletHistoryMobileScreen}
                        />
                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/wallets/:currency/withdraw'
                            component={WithdrawMobileScreen}
                        />
                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/wallets/:currency_id/deposit'
                            component={DepositMobileScreen}
                        />

                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/orders'
                            component={OrdersMobileScreen}
                        />
                        <PrivateRoute
                            exact
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/profile'
                            component={ProfileMobileScreen}
                        />
                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/profile/account-activity'
                            component={ProfileAccountActivityMobileScreen}
                        />
                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/api-keys'
                            component={ProfileApiKeysMobileScreen}
                        />
                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/profile/language'
                            component={ProfileLanguageMobileScreen}
                        />
                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/profile/2fa'
                            component={ProfileAuthMobileScreen}
                        />
                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/profile/change-password'
                            component={ProfileChangePasswordMobileScreen}
                        />
                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/profile/verification'
                            component={ProfileVerificationMobileScreen}
                        />
                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/profile/kyc/verify'
                            component={MobilePersonalVerify}
                        />
                        {/* <PrivateRoute
							loading={userLoading}
							isLogged={isLoggedIn}
							path="/profile/kyc"
							component={MobileVerifyAccount}
						/> */}
                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/profile/theme'
                            component={ProfileThemeMobileScreen}
                        />
                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/wallets/deposit/fiat/:currency_id'
                            exact
                            component={MobileFiatDepositScreen}
                        />

                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/wallets/withdraw/fiat/:currency_id'
                            exact
                            component={MobileFiatWithdrawScreen}
                        />
                        <PrivateRoute
                            loading={userLoading}
                            isLogged={isLoggedIn}
                            path='/wallets/earn'
                            component={MobileEarnAssetsScreen}
                        />
                        <PublicRoute
                            exact={true}
                            path='/coming'
                            component={MobileComingSoonScreen}
                        />

                        <PublicRoute
                            loading={userLoading}
                            path='/assets-fee'
                            component={MobileAssetFee}
                        />
                        <PublicRoute
                            loading={userLoading}
                            path='/competitions/detail/:id'
                            component={MobileCompetitionDetailScreen}
                        />

                        <PublicRoute
                            loading={userLoading}
                            path='/competitions'
                            component={MobileCompetitionListScreen}
                        />




                        <Route path='**'>
                            <Redirect to='/trading' />
                        </Route>
                    </Switch>
                    {isLoggedIn && <WalletsFetch />}
                    {this.handleRenderExpiredSessionModal()}
                </div>
            );
        }

        return (
            <div className={`container-fluid pg-layout ${tradingCls}`}>
                <Switch>
                    <PublicRoute
                        exact={true}
                        path='/'
                        component={HomepageScreen}
                        title={this.translate('page.homepage.title')}
                    />
                    <PublicRoute exact={true} path='/magic-link' component={MagicLink} />
                    <PublicRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/login'
                        component={LogInScreen}
                        title={this.translate('page.body.user.loggin')}
                    />
                    <PublicRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/register'
                        component={RegisterScreen}
                    />
                    <PublicRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/accounts/confirmation'
                        component={VerificationScreen}
                    />
                    <PublicRoute
                        loading={userLoading}
                        // isLogged={isLoggedIn}
                        path='/accounts/password_reset'
                        component={ChangeForgottenPasswordScreen}
                    />
                    <PublicRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/forgot_password'
                        component={ForgotPasswordScreen}
                    />
                    <PublicRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/email-verification'
                        component={EmailVerificationScreen}
                    />
                    <PublicRoute
                        loading={userLoading}
                        path='/meca-team'
                        exact
                        component={OurTeamScreen}
                        title={this.translate('page.footer.contact.ourTeam.text')}
                    />
                    {/*<PublicRoute
                        loading={userLoading}
                        path='/our-team/profile/:id'
                        exact
                        component={OurTeamProfileScreen}
                    /> */}

                    <PublicRoute
                        loading={userLoading}
                        path='/coin-list'
                        exact
                        component={CoinList}
                        title={this.translate('page.coinList.title')}
                    />
                    <PublicRoute
                        loading={userLoading}
                        path='/coin-list/detail/:currencyId'
                        exact
                        component={CoinListDetail}
                        title={'Coin detail'}
                    />
                    <PublicRoute
                        loading={userLoading}
                        path='/referral'
                        exact
                        component={ReferralScreen}
                        title={'Referral'}
                    />
                    <PublicRoute
                        loading={userLoading}
                        path='/listing'
                        exact
                        component={ListingSubmit}
                        title={'Listing'}
                    />
                    <PublicRoute
                        loading={userLoading}
                        path='/competitions'
                        exact
                        component={CompetitionListScreen}
                        title={this.translate('page.footer.contact.ourTeam.text')}
                    />
                    <PublicRoute
                        loading={userLoading}
                        path='/competitions/detail/:id'
                        exact
                        component={CompetitionDetailScreen}
                        title={this.translate('page.footer.contact.ourTeam.text')}
                    />

                    <PublicRoute
                        loading={userLoading}
                        path={appRouter.preSaleUrl}
                        exact
                        component={LaunchpadScreen}
                        title={'Presale'}
                    />
                    <PublicRoute
                        loading={userLoading}
                        path={`${appRouter.preSaleDetailUrl}/:id`}
                        exact
                        component={LaunchpadDetailScreen}
                        title={'presale Detail'}
                        />
                      <PublicRoute
                        loading={userLoading}
                        path='/competitions'
                        exact
                        component={CompetitionListScreen}
                        title={this.translate('page.footer.contact.ourTeam.text')}
                    />
                      <PublicRoute
                        loading={userLoading}
                        path='/competitions'
                        exact
                        component={CompetitionListScreen}
                        title={this.translate('page.footer.contact.ourTeam.text')}
                    />
                    <PublicRoute path='/404' component={RestrictedScreen} />
                    <PublicRoute path='/500' component={MaintenanceScreen} />
                    <PublicRoute
                        exact={false}
                        path={`${appRouter.marketURL}`}
                        component={TradingScreen}
                    />
                    <PublicRoute exact path='/markets' component={MarketListScreen} />
                    <PublicRoute exact={false} path='/coin-fee' component={AssetsFeeScreen} />
                    <PublicRoute
                        exact
                        path={appRouter.announcementURL}
                        component={AnnouncementScreen}
                        title={this.translate('page.profile.Announcements.title')}
                    />
                    <PublicRoute
                        exact
                        path={`${appRouter.announcementDetailURL}/:id`}
                        component={AnnouncementDetailScreen}
                    />
                    <PrivateRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/profile/kyc'
                        component={NewVerifyAccount}
                    />
                    <PrivateRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/orders'
                        component={OrdersTabScreen}
                        title={this.translate('page.history.orders.title')}
                    />
                    <PrivateRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/history'
                        component={HistoryScreen}
                        title={this.translate('page.history.title')}
                    />
                    <PrivateRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/confirm'
                        component={ConfirmScreen}
                    />
                    <PrivateRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/profile'
                        component={ProfileScreen}
                    />
                    {/* <PrivateRoute loading={userLoading} isLogged={isLoggedIn} path="/wallets" component={WalletsScreen} /> */}
                    {/* <PrivateRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/wallets'
                        exact
                        component={WalletScreen}
                        title={this.translate('page.body.wallets.setDocumentTitle')}
                    />
                    <PrivateRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/wallets'
                        exact
                        component={WalletScreen}
                        title={this.translate('page.wallet.title')}
                    /> */}
                    
                    <PrivateRoute loading={userLoading} isLogged={isLoggedIn} path='/wallets'><AssetsLayout /></PrivateRoute>

                    <PrivateRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/wallets/transaction/withdraw'
                        exact
                        component={TransactionWithdraw}
                        title={this.translate('page.wallet.title')}
                    />

                    <PrivateRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/wallets/transaction/deposit'
                        exact
                        component={TransactionDeposit}
                        title={this.translate('page.wallet.title')}
                    />

                    <PrivateRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/wallets/deposit/coin/:currency_id'
                        exact
                        component={DepositScreen}
                        title={this.translate('page.body.wallet.deposit')}
                    />
                    <PrivateRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/wallets/deposit/fiat/:currency_id'
                        exact
                        component={FiatDepositScreen}
                    />
                    <PrivateRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/wallets/withdraw/coin/:currency_id'
                        exact
                        component={WithdrawScreen}
                    />
                    <PrivateRoute
                        loading={userLoading}
                        isLogged={isLoggedIn}
                        path='/wallets/withdraw/fiat/:currency_id'
                        exact
                        component={FiatWithdrawScreen}
                    />
                    {/* <PrivateRoute
						loading={userLoading}
						isLogged={isLoggedIn}
						path="/security/2fa"
						component={ProfileTwoFactorAuthScreen}
					/> */}
                    {/* new feature */}
                    {/* <PublicRoute path="/coming-soon" component={ComingSoonScreen}></PublicRoute> */}
                    <PublicRoute path='/transactions' exact component={TransactionListScreen} />
                    <PublicRoute path='/airdrops' exact component={AirdropCoinListScreen} />
                    {/* new feature */}
                    {/* old feature */}
                    {/* <PublicRoute path="/event/detail" component={EventDetailScreen}></PublicRoute> */}
                    {/* old feature */}
                    {/* <PublicRoute path='/ieo' exact component={IEOListingScreen} />
                    <PublicRoute path='/ieo/detail/:ieoID' exact component={IEODetailScreen} /> */}
                    {/* <PublicRoute path='/promotion' exact component={PromotionScreen} /> */}
                    {/* <PublicRoute
                        path='/promotion/detail/:promotion_id'
                        exact
                        component={PromotionDetailScreen}
                    /> */}
                    <PublicRoute path='/vote' exact component={VoteScreen} />
                    {/* <PublicRoute path='/competition' exact component={CompetitionListingScreen} /> */}
                    {/* <PublicRoute
                        path='/competition/:competition_id'
                        exact
                        component={CompetitionDetailScreen}
                    /> */}
                    {/* <PublicRoute path='/invest-pool' exact component={StakingListScreen} /> */}
                    {/* <PublicRoute
                        path='/invest-pool/detail/:stake_id'
                        exact
                        component={StakingDetailScreen}
                    /> */}
                    <PublicRoute
                        path='/listing/submit/:packId'
                        exact
                        component={SubmitAssetsScreen}
                    />
                    <PrivateRoute
                        path='/listing/submit/:packId'
                        exact
                        component={SubmitAssetsScreen}
                    />
                    <PrivateRoute
                        path='/listing/complete/:packId'
                        exact
                        component={SuccessSubmitScreen}
                    />
                    <PublicRoute exact={true} path='/coming' component={ComingSoonScreen} />
                    <PublicRoute path='**'>
                        <Redirect to={appRouter.defaultMarket} />
                    </PublicRoute>
                </Switch>
                {isLoggedIn && <WalletsFetch />}
                {this.handleRenderExpiredSessionModal()}
            </div>
        );
    }

    private getLastAction = () => {
        if (localStorage.getItem(STORE_KEY) !== null) {
            return parseInt(localStorage.getItem(STORE_KEY) || '0', 10);
        }

        return 0;
    };

    private setLastAction = (lastAction: number) => {
        localStorage.setItem(STORE_KEY, lastAction.toString());
    };

    private initListener = () => {
        this.reset();
        for (const type of LayoutComponent.eventsListen) {
            document.body.addEventListener(type, this.reset);
        }
    };

    private reset = () => {
        this.setLastAction(Date.now());
    };

    private initInterval = () => {
        this.timer = setInterval(() => {
            this.check();
        }, parseFloat(sessionCheckInterval()));
    };

    private check = () => {
        const { user } = this.props;
        const now = Date.now();
        const timeleft = this.getLastAction() + parseFloat(minutesUntilAutoLogout()) * 60 * 1000;
        const diff = timeleft - now;
        const isTimeout = diff < 0;
        if (isTimeout && user.email) {
            if (user.state === 'active') {
                this.handleChangeExpSessionModalState();
            }

            this.props.logout();
        }
    };

    private handleSubmitExpSessionModal = () => {
        const { history } = this.props;
        this.handleChangeExpSessionModalState();
        history.push('/login');
    };

    private handleRenderExpiredSessionModal = () => {
        const { isShownExpSessionModal } = this.state;

        return (
            <NewModal
                type='warning'
                show={isShownExpSessionModal}
                onHide={this.handleChangeExpSessionModalState}
                titleModal={this.translate('page.modal.expired.title')}
                bodyModal={
                    <div className='d-flex flex-column align-items-center justify-content-center gap-3 expired-body'>
                        <div className='d-flex flex-column align-items-center justify-content-center text-center expired-body_content '>
                            <h4 className='text-uppercase   text-white '>
                                {this.translate('page.modal.expired.title')}
                            </h4>
                        </div>

                        <Button
                            style={{ backgroundColor: 'var(--primary)', borderRadius: '23.5px' }}
                            block={true}
                            type='button'
                            onClick={this.handleSubmitExpSessionModal}
                            size='lg'
                            variant='primary'
                        >
                            {this.translate('page.modal.expired.submit')}
                        </Button>
                    </div>
                }
            />
        );
    };

    private handleChangeExpSessionModalState = () => {
        this.setState({
            isShownExpSessionModal: !this.state.isShownExpSessionModal,
        });
    };

    private handleApplyCustomization = (customization: CustomizationDataInterface) => {
        const rootElement = document.documentElement;
        const parsedSettings =
            customization && customization.settings ? JSON.parse(customization.settings) : null;

        if (rootElement && parsedSettings && parsedSettings.theme_colors) {
            parsedSettings.theme_colors.reduce((result, item) => {
                const newItemColor = item.value;

                if (newItemColor) {
                    rootElement.style.setProperty(item.key, item.value);
                }

                return result;
            }, {});

            this.props.toggleChartRebuild();
        }
    };
}

const mapStateToProps: MapStateToProps<ReduxProps, {}, RootState> = state => ({
    configsLoading: selectConfigsLoading(state),
    configsSuccess: selectConfigsSuccess(state),
    colorTheme: selectCurrentColorTheme(state),
    currentMarket: selectCurrentMarket(state),
    customization: selectCustomizationData(state),
    user: selectUserInfo(state),
    isLoggedIn: selectUserLoggedIn(state),
    isMobileDevice: selectMobileDeviceState(state),
    userLoading: selectUserFetching(state),
    rangerState: selectRanger(state),
    platformAccessStatus: selectPlatformAccessStatus(state),
});

const mapDispatchToProps: MapDispatchToProps<DispatchProps, {}> = dispatch => ({
    fetchConfigs: () => dispatch(configsFetch()),
    fetchCustomization: () => dispatch(customizationFetch()),
    logout: () => dispatch(logoutFetch()),
    toggleChartRebuild: () => dispatch(toggleChartRebuild()),
    userFetch: () => dispatch(userFetch()),
    rangerConnect: payload => dispatch(rangerConnectFetch(payload)),
    walletsReset: () => dispatch(walletsReset()),
});

export const Layout = compose(
    injectIntl,
    withRouter,
    connect(mapStateToProps, mapDispatchToProps),
)(LayoutComponent) as any;
