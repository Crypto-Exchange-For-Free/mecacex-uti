import { createBrowserHistory } from 'history';
import { AppChart } from 'mobile/plugins/App';
import * as React from 'react';
import * as ReactGA from 'react-ga';
import { IntlProvider } from 'react-intl';
import { useSelector } from 'react-redux';
import { Route, Router, Switch, useLocation } from 'react-router';
import { gaTrackerKey } from './api';
import { ErrorWrapper } from './containers';
import { useCurrenciesFetchInterval, useSetMobileDevice } from './hooks';
import { mobileTranslations } from './mobile/translations';
import { selectCurrentLanguage, selectMobileDeviceState } from './modules';
import { languageMap } from './translations';
import { ModalContainer } from './containers/Modal/ModalContainer';
import { usePopupFetch } from 'hooks/usePopupFetch';
import { PopupContainer } from 'containers/Popup/Popup';

const gaKey = gaTrackerKey();
const browserHistory = createBrowserHistory();

if (gaKey) {
    ReactGA.initialize(gaKey);
    browserHistory.listen(location => {
        ReactGA.set({ page: location.pathname });
        ReactGA.pageview(location.pathname);
    });
}

/* Mobile components */
const MobileFooter = React.lazy(() =>
    import('./mobile/components/NewBottomNavbar').then(({ BottomNavbar }) => ({
        default: BottomNavbar,
    })),
);
const MobileHeader = React.lazy(() =>
    import('./mobile/components/Header').then(({ Header }) => ({ default: Header })),
);

/* Desktop components */
const AlertsContainer = React.lazy(() =>
    import('./containers/Alerts').then(({ Alerts }) => ({ default: Alerts })),
);
const CustomizationContainer = React.lazy(() =>
    import('./containers/Customization').then(({ Customization }) => ({ default: Customization })),
);
const FooterContainer = React.lazy(() =>
    import('./containers/Footer').then(({ Footer }) => ({ default: Footer })),
);
const HeaderContainer = React.lazy(() =>
    import('./containers/Header').then(({ Header }) => ({ default: Header })),
);
const SidebarContainer = React.lazy(() =>
    import('./containers/Sidebar').then(({ Sidebar }) => ({ default: Sidebar })),
);
const LayoutContainer = React.lazy(() =>
    import('./routes').then(({ Layout }) => ({ default: Layout })),
);

const getTranslations = (lang: string, isMobileDevice: boolean) => {
    if (isMobileDevice) {
        return {
            ...languageMap[lang],
            ...mobileTranslations[lang],
        };
    }

    return languageMap[lang];
};

const RenderDeviceContainers = () => {
    const isMobileDevice = useSelector(selectMobileDeviceState);
    const { pathname } = useLocation();
    const hideHeaderFooterPath = new Set([
        '/login',
        '/register',
        '/forgot_password',
        '/accounts/password_reset',
    ]);
    const isHideHeaderFooter = hideHeaderFooterPath.has(pathname);
    if (isMobileDevice) {
        return (
            <div className='pg-mobile-app'>
                {!isHideHeaderFooter && <MobileHeader />}
                <AlertsContainer />
                <ModalContainer />
                <LayoutContainer />
                {!isHideHeaderFooter && <MobileFooter />}
            </div>
        );
    }

    return (
        <React.Fragment>
            <HeaderContainer />
            <SidebarContainer />
            <CustomizationContainer />
            <ModalContainer />
            <AlertsContainer />
            <LayoutContainer />
            <FooterContainer />
        </React.Fragment>
    );
};

export const App = () => {
    useCurrenciesFetchInterval();
    useSetMobileDevice();
	const popups = usePopupFetch();
    const lang = useSelector(selectCurrentLanguage);
    const isMobileDevice = useSelector(selectMobileDeviceState);

    return (
        <IntlProvider locale={lang} messages={getTranslations(lang, isMobileDevice)} key={lang}>
            <Router history={browserHistory}>
                <Switch>
                    <Route exact={true} path='/app-chart'>
                        <ErrorWrapper>
                            <React.Suspense fallback={null}>
                                <AppChart />
                            </React.Suspense>
                        </ErrorWrapper>
                    </Route>
                    <Route path='**'>
                        <ErrorWrapper>
                            <React.Suspense fallback={null}>
                                <RenderDeviceContainers />
								{popups.length > 0 && popups.map((popup, index) => (
									<PopupContainer key={popup.popupId} popup={popup} />
								))}
                            </React.Suspense>
                        </ErrorWrapper>
                    </Route>
                </Switch>
            </Router>
        </IntlProvider>
    );
};
