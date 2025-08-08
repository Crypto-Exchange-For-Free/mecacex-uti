import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useHistory } from 'react-router-dom';
import { FormattedMessage } from 'react-intl';
import classNames from 'classnames';
import { LANGUAGES } from '../../constants';
import { useOnClickOutside } from 'hooks/useOnClickOutside';
import { useTranslate } from 'hooks/useTranslate';
import { LinkCustom } from 'components/LinkCustom';
import {
    changeLanguage,
    LanguageCode,
    logoutFetch,
    selectCurrentLanguage,
    selectUserInfo,
    selectUserLoggedIn,
} from '../../modules';
import _toUpper from 'lodash/toUpper';
import { AnnouncementsIcon, ApiIcon, CoinListIcon, FeeIcon, SpotIcon, SubmitListingIcon } from './icons';
import orderIcon from './icons/order.svg';
import historyIcon from './icons/history.svg';
import marketIcon from './icons/market.svg';
import logoutIcon from './icons/logOut.svg';
import userIcon from './icons/user.svg';
import userInviteIcon from './icons/userInvite.svg';
import { HeaderCoinSearch } from 'containers';
import appRouter from 'routes/AppRoute';
import { logoTextImage } from 'assets';
import { ArrowIcon } from 'assets/images/customization/ArrowIcon';
import SupportIcon from 'assets/images/customization/SupportIcon';
import DepositLink from 'components/DepositButton';
import { PreSaleIcon } from './icons/PreSaleIcon';
import CompetitionIcon from 'assets/icons/CompetitionIcon';

type HeaderControl =
    | 'EarnCoinFree'
    | 'launchpad'
    | 'register'
    | 'login'
    | 'wallets'
    | ''
    | 'account'
    | 'order'
    | 'market'
    | 'languages'
    | 'trade'
    | 'listing'
    | 'ieo'
    | 'earn'
    | 'more';

export const Header: React.FC = () => {
    const history = useHistory();
    const isLoggedIn = useSelector(selectUserLoggedIn);
    const user = useSelector(selectUserInfo);
    const currentLanguage = useSelector(selectCurrentLanguage);
    const [activeNow, setActiveNow] = React.useState<HeaderControl>('');
    const [activeItemDrop, setActiveItemDrop] = React.useState('');
    const refHeader = React.useRef<HTMLDivElement>(null);
    const locationHeader = window.location.href.split('/').pop();

    useOnClickOutside(refHeader, () => {
        setActiveNow(locationHeader as HeaderControl);
        setActiveItemDrop('');
    });
    const dispatch = useDispatch();
    const translate = useTranslate();

    const getInfoCurrentLanguage = () => {
        return LANGUAGES.find(lang => lang.code === currentLanguage);
    };
    React.useEffect(() => {
        setStateActiveNow(String(locationHeader) as HeaderControl);
        setActiveNow(String(locationHeader) as HeaderControl);
        setActiveItemDrop('');
    }, []);

    const setStateActiveNow = (nameActive: HeaderControl) => {
        setActiveNow(nameActive);
        setActiveItemDrop('');
    };

    const classActiveItemDrop = React.useCallback(
        (nameItem: string) =>
            classNames(
                'header__right-menu__dropdown__wrap__content__title d-flex align-items-center ',
                {
                    'header__right-menu__dropdown__wrap__content__title--active':
                        activeItemDrop === nameItem,
                },
            ),
        [activeItemDrop],
    );

    const classActiveLeftItemDrop = React.useCallback(
        (nameItem: string) => {
            return classNames(
                'header__left-menu__dropdown__wrap__content__title d-flex align-items-center',
                {
                    'header__left-menu__dropdown__wrap__content__title--active':
                        activeItemDrop === nameItem,
                },
            );
        },
        [activeItemDrop],
    );

    const classLinkActive = React.useCallback(
        (nameActive: HeaderControl) => {
            return classNames('header__left-menu__dropdown__wrap', {
                'header__left-menu__dropdown__wrap--active': activeNow === nameActive,
            });
        },
        [activeNow],
    );

    const classLinkRightActive = React.useCallback(
        (nameActive: HeaderControl) => {
            return classNames('header__right-menu__dropdown__wrap', {
                'header__right-menu__dropdown__wrap--active': activeNow === nameActive,
            });
        },
        [activeNow],
    );

    const classLinkActiveTitleDrop = React.useCallback(
        (nameActive: HeaderControl) => {
            return classNames(
                'header__right-menu__dropdown__wrap__dropbtn d-flex flex-row align-items-center',
                {
                    'header__right-menu__dropdown__wrap__dropbtn--active': activeNow === nameActive,
                },
            );
        },
        [activeNow],
    );

    const getLanguageActiveClassName = React.useCallback(
        (code: LanguageCode) => {
            return classNames(
                {
                    'language--active': code === currentLanguage,
                },
                'd-flex align-items-center language',
            );
        },
        [currentLanguage],
    );

    const renderWalletLink = React.useCallback(() => {
        const classItemTitle = classNames('header__right-menu__item__title flex-shrink-0', {
            'header__right-menu__item__title--active': activeNow === 'wallets',
        });

        return (
            isLoggedIn && (
                <div className={classItemTitle} onClick={() => setStateActiveNow('wallets')}>
                    <LinkCustom to='/wallets'>{translate('page.header.assets')}</LinkCustom>
                </div>
            )
        );
    }, [activeNow, isLoggedIn, translate]);

    const renderOrderTab = React.useCallback(() => {
        return (
            isLoggedIn && (
                <div className='header__left-menu__dropdown flex-shrink-0'>
                    <div
                        className={classLinkRightActive('order')}
                        onMouseEnter={() => setStateActiveNow('order')}
                        onMouseLeave={() => setStateActiveNow('')}
                    >
                        <span className={classLinkActiveTitleDrop('order')}>
                            {translate('page.body.landing.header.orders')}
                            <div className='header__right-menu__dropdown__wrap__dropbtn__icon-drop-down'></div>
                        </span>
                        {activeNow === 'order' && (
                            <div className='header__right-menu__dropdown__wrap__content'>
                                <LinkCustom to='/orders'>
                                    <div className='header__right-menu__dropdown__wrap__content__item'>
                                        <img
                                            src={orderIcon}
                                            className='header__right-menu__dropdown__wrap__content__item__icon'
                                        />
                                        <div className='header__right-menu__dropdown__wrap__content__item__link'>
                                            <div className='header__right-menu__dropdown__wrap__content__item__link__title'>
                                                {translate('page.body.landing.header.openOrder')}
                                            </div>
                                        </div>
                                        <div className='header-menu__arrow'>
                                            <ArrowIcon />
                                        </div>
                                    </div>
                                </LinkCustom>
                                <LinkCustom to='/history'>
                                    <div className='header__right-menu__dropdown__wrap__content__item'>
                                        <img
                                            src={historyIcon}
                                            className='header__right-menu__dropdown__wrap__content__item__icon'
                                        />
                                        <div className='header__right-menu__dropdown__wrap__content__item__link'>
                                            <div className='header__right-menu__dropdown__wrap__content__item__link__title'>
                                                {translate('page.body.landing.header.history')}
                                            </div>
                                        </div>
                                        <div className='header-menu__arrow'>
                                            <ArrowIcon />
                                        </div>
                                    </div>
                                </LinkCustom>
                            </div>
                        )}
                    </div>
                </div>
            )
        );
    }, [activeNow, isLoggedIn]);

    const renderTradeTab = React.useCallback(() => {
        return (
            <div>
                <div
                    className={classLinkRightActive('trade')}
                    onMouseEnter={() => setStateActiveNow('trade')}
                    onMouseLeave={() => setStateActiveNow('')}
                >
                    <span className={classLinkActiveTitleDrop('trade')}>
                        {translate('page.body.landing.header.trade')}
                        <div className='header__right-menu__dropdown__wrap__dropbtn__icon-drop-down'>
                            {' '}
                        </div>
                    </span>
                    {activeNow === 'trade' && (
                        <div className='header__left-menu__dropdown__wrap__content'>
                            <LinkCustom to={appRouter.defaultMarket}>
                                <div className='header__left-menu__dropdown__wrap__content__item'>
                                    <SpotIcon className='header__left-menu__dropdown__wrap__content__item__icon' />
                                    <div className='header__left-menu__dropdown__wrap__content__item__link'>
                                        <div className='header__left-menu__dropdown__wrap__content__item__link__title'>
                                            {translate('header.trade.dropdown.spot')}
                                        </div>
                                        <div className='header__left-menu__dropdown__wrap__content__item__link__subtitle'>
                                            {translate('header.trade.dropdown.spot.description')}
                                        </div>
                                    </div>
                                    <div className='header-menu__arrow'>
                                        <ArrowIcon />
                                    </div>
                                </div>
                            </LinkCustom>
                            <LinkCustom to={appRouter.preSaleUrl}>
                                <div className='header__left-menu__dropdown__wrap__content__item'>
                                    <PreSaleIcon active className='header__left-menu__dropdown__wrap__content__item__icon'/>
                                    <div className='header__left-menu__dropdown__wrap__content__item__link'>
                                        <div className='header__left-menu__dropdown__wrap__content__item__link__title'>
                                            {translate('header.dropdown.Launchpad')}
                                        </div>
                                        <p className='header__left-menu__dropdown__wrap__content__item__link__subtitle'>
                                            {translate('header.dropdown.Launchpad.description')}
                                        </p>
                                    </div>
                                    <div className='header-menu__arrow'>
                                        <ArrowIcon />
                                    </div>
                                </div>
                            </LinkCustom>
                        </div>
                    )}
                </div>
            </div>
        );
    }, [activeNow]);

    const renderMoreTab = React.useCallback(() => {
        return (
            <div className='header__left-menu__dropdown flex-shrink-0'>
                <div
                    className={classLinkRightActive('more')}
                    onMouseEnter={() => setStateActiveNow('more')}
                    onMouseLeave={() => setStateActiveNow('')}
                >
                    <span className={classLinkActiveTitleDrop('more')}>
                        {translate('page.body.landing.header.more')}
                        <div className='header__right-menu__dropdown__wrap__dropbtn__icon-drop-down'>
                            {' '}
                        </div>
                    </span>
                    {activeNow === 'more' && (
                        <div className='header__left-menu__dropdown__wrap__content'>
                            <LinkCustom to={appRouter.listing}>
                                <div className='header__left-menu__dropdown__wrap__content__item'>
                                    <SubmitListingIcon className='header__left-menu__dropdown__wrap__content__item__icon'/>
                                    <div className='header__left-menu__dropdown__wrap__content__item__link'>
                                        <div className='header__left-menu__dropdown__wrap__content__item__link__title'>
                                            {translate('header.listing.link.text')}
                                        </div>
                                        <p className='header__left-menu__dropdown__wrap__content__item__link__subtitle'>
                                            {translate('header.listing.link.text.description')}
                                        </p>
                                    </div>
                                    <div className='header-menu__arrow'>
                                        <ArrowIcon />
                                    </div>
                                </div>
                            </LinkCustom>
                            <LinkCustom to={appRouter.announcementURL}>
                                <div className='header__left-menu__dropdown__wrap__content__item'>
                                    <AnnouncementsIcon className='header__left-menu__dropdown__wrap__content__item__icon' />
                                    <div className='header__left-menu__dropdown__wrap__content__item__link'>
                                        <div className='header__left-menu__dropdown__wrap__content__item__link__title'>
                                            {translate('header.more.dropdown.announcements')}
                                        </div>
                                        <div className='header__left-menu__dropdown__wrap__content__item__link__subtitle'>
                                            {translate(
                                                'header.more.dropdown.announcements.description',
                                            )}
                                        </div>
                                    </div>
                                    <div className='header-menu__arrow'>
                                        <ArrowIcon />
                                    </div>
                                </div>
                            </LinkCustom>
                            
                            <LinkCustom to='/coin-fee'>
                                <div className='header__left-menu__dropdown__wrap__content__item'>
                                    <FeeIcon className='header__left-menu__dropdown__wrap__content__item__icon' />
                                    <div className='header__left-menu__dropdown__wrap__content__item__link'>
                                        <div className='header__left-menu__dropdown__wrap__content__item__link__title'>
                                            {translate('header.more.dropdown.assetsFee')}
                                        </div>
                                        <div className='header__left-menu__dropdown__wrap__content__item__link__subtitle'>
                                            {translate(
                                                'header.more.dropdown.assetsFee.description',
                                            )}
                                        </div>
                                    </div>
                                    <div className='header-menu__arrow'>
                                        <ArrowIcon />
                                    </div>
                                </div>
                            </LinkCustom>
                            <LinkCustom to='/competitions'>
                                <div className='header__left-menu__dropdown__wrap__content__item'>
                                    <CompetitionIcon className='header__left-menu__dropdown__wrap__content__item__icon' />
                                    <div className='header__left-menu__dropdown__wrap__content__item__link'>
                                        <div className='header__left-menu__dropdown__wrap__content__item__link__title'>
                                            {translate( 'header.more.dropdown.competitions')}
                                        </div>
                                        <div className='header__left-menu__dropdown__wrap__content__item__link__subtitle'>
                                            {translate(
                                              'header.more.dropdown.competitions.description',
                                            )}
                                        </div>
                                    </div>
                                    <div className='header-menu__arrow'>
                                        <ArrowIcon />
                                    </div>
                                </div>
                            </LinkCustom>
                            <a href='https://api.mecacex.com/' target='blank'>
                                <div className='header__left-menu__dropdown__wrap__content__item'>
                                    <ApiIcon className='header__left-menu__dropdown__wrap__content__item__icon' />
                                    <div className='header__left-menu__dropdown__wrap__content__item__link'>
                                        <div className='header__left-menu__dropdown__wrap__content__item__link__title'>
                                            APIs
                                        </div>
                                        <div className='header__left-menu__dropdown__wrap__content__item__link__subtitle'>
                                            {translate('header.more.dropdown.API.description')}
                                        </div>
                                    </div>
                                </div>
                                <div className='header-menu__arrow'>
                                    <ArrowIcon />
                                </div>
                            </a>
                        </div>
                    )}
                </div>
            </div>
        );
    }, [activeNow]);

    const renderMarketTab = React.useCallback(() => {
        return (
            <div>
                <div
                    className={classLinkRightActive('market')}
                    onMouseEnter={() => setStateActiveNow('market')}
                    onMouseLeave={() => setStateActiveNow('')}
                >
                    <span className={classLinkActiveTitleDrop('market')}>
                        {translate('header.markets.link.text')}
                        <div className='header__right-menu__dropdown__wrap__dropbtn__icon-drop-down'>
                            {' '}
                        </div>
                    </span>
                    {activeNow === 'market' && (
                        <div className='header__left-menu__dropdown__wrap__content'>
                            <LinkCustom to='/markets'>
                                <div className='header__left-menu__dropdown__wrap__content__item'>
                                    <img
                                        src={marketIcon}
                                        className='header__left-menu__dropdown__wrap__content__item__icon'
                                    />
                                    <div className='header__left-menu__dropdown__wrap__content__item__link'>
                                        <div className='header__left-menu__dropdown__wrap__content__item__link__title'>
                                            {translate('page.homePage.marketOverview.title')}
                                        </div>
                                        <p className='header__left-menu__dropdown__wrap__content__item__link__subtitle'>
                                            {translate('header.marketOverview.link.text.description')}
                                        </p>
                                    </div>
                                    <div className='header-menu__arrow'>
                                        <ArrowIcon />
                                    </div>
                                </div>
                            </LinkCustom>
                            <LinkCustom to={'/coin-list'}>
                                <div className='header__left-menu__dropdown__wrap__content__item'>
                                    <CoinListIcon className='header__left-menu__dropdown__wrap__content__item__icon' />
                                    <div className='header__left-menu__dropdown__wrap__content__item__link'>
                                        <div className='header__left-menu__dropdown__wrap__content__item__link__title'>
                                            {translate('header.trade.dropdown.coinList')}
                                        </div>
                                        <div className='header__left-menu__dropdown__wrap__content__item__link__subtitle'>
                                            {translate(
                                                'header.trade.dropdown.coinList.description',
                                            )}
                                        </div>
                                    </div>
                                    <div className='header-menu__arrow'>
                                        <ArrowIcon />
                                    </div>
                                </div>
                            </LinkCustom>
                        </div>
                    )}
                </div>
            </div>
        );
    }, [activeNow]);

    const renderLogout = React.useCallback(() => {
        if (!isLoggedIn) {
            return null;
        }

        return (
            <LinkCustom
                to=' '
                onClick={() => {
                    dispatch(logoutFetch());
                    setStateActiveNow('');
                    setActiveItemDrop('');
                }}
            >
                <div className='header__right-menu__dropdown__wrap__content__title d-flex align-items-center'>
                    <img
                        src={logoutIcon}
                        alt=''
                        className='header__right-menu__dropdown__wrap__content__title__icon mr-2'
                    />
                    <FormattedMessage id={'page.body.profile.content.action.logout'} />
                </div>
                <div className='header-menu__arrow'>
                    <ArrowIcon />
                </div>
            </LinkCustom>
        );
    }, [isLoggedIn]);

    const renderProfileLink = React.useCallback(() => {
        return (
            isLoggedIn && (
                <LinkCustom
                    to='/profile'
                    onClick={() => {
                        setStateActiveNow('account');
                        setActiveItemDrop('profile');
                    }}
                >
                    <div className={classActiveItemDrop('profile')}>
                        <img
                            src={userIcon}
                            alt=''
                            className='header__right-menu__dropdown__wrap__content__title__icon mr-2'
                        />
                        <FormattedMessage id={'page.header.navbar.profile'} />
                    </div>
                    <div className='header-menu__arrow'>
                        <ArrowIcon />
                    </div>
                </LinkCustom>
            )
        );
    }, [isLoggedIn]);

    const renderReferralLink = React.useCallback(() => {
        return (
            isLoggedIn && (
                <LinkCustom
                    to='/referral'
                    onClick={() => {
                        setStateActiveNow('account');
                        setActiveItemDrop('referral');
                    }}
                >
                    <div className={classActiveItemDrop('referral')}>
                        <img
                            src={userInviteIcon}
                            alt=''
                            className='header__right-menu__dropdown__wrap__content__title__icon mr-2'
                        />
                        <FormattedMessage id={'page.header.navbar.referral'} />
                    </div>
                    <div className='header-menu__arrow'>
                        <ArrowIcon />
                    </div>
                </LinkCustom>
            )
        );
    }, [isLoggedIn]);

    const renderProfileTab = React.useCallback(() => {
        return (
            isLoggedIn && (
                <>
                    <div className='header__left-menu__dropdown flex-shrink-0'>
                        <div
                            className={classLinkRightActive('account')}
                            onMouseEnter={() => setStateActiveNow('account')}
                            onMouseLeave={() => setStateActiveNow('')}
                            style={{ padding: 0, transform: 'translateY(-4px)' }}
                        >
                            <span className={classLinkActiveTitleDrop('account')}>
                                <div className='header-avatar'>
                                    <div className='header-avatar__letter'>
                                        {user.email[0].toUpperCase()}
                                    </div>
                                </div>
                            </span>
                            {activeNow === 'account' && (
                                <div className='header__right-menu__dropdown__wrap__content header__right-menu__dropdown__wrap__content--account'>
                                    {renderProfileLink()}
                                    {renderReferralLink()}
                                    {renderLogout()}
                                </div>
                            )}
                        </div>
                    </div>
                </>
            )
        );
    }, [activeNow, isLoggedIn, user]);

    const renderDepositTab = React.useCallback(() => {
        return (
            isLoggedIn && (
                <>
                    <div className='header__left-menu__dropdown flex-shrink-0'>
                        <DepositLink/>
                    </div>
                </>
            )
        );
    }, [isLoggedIn, user]);

    const redirectSignIn = React.useCallback(() => {
        history.push('/login');
    }, []);

    const redirectSingUp = React.useCallback(() => {
        history.push('/register');
    }, []);

    const renderUnLogin = React.useCallback(() => {
        const classLinkActiveRegister = classNames(
            'header__right-menu__item__title header__right-menu__item__title--btn ',
            {
                'header__right-menu__item__title--btn--active': activeNow === 'register',
            },
        );

        return (
            !isLoggedIn && (
                <>
                    <div
                        className='header__right-menu__item flex-shrink-0 custom-poiter'
                        onClick={e => {
                            redirectSignIn();
                            setStateActiveNow('login');
                        }}
                    >
                        <div className='header__right-menu__item__title'>
                            <span>{translate('page.body.landing.header.button2')}</span>
                        </div>
                    </div>
                    <div
                        className='header__right-menu__item flex-shrink-0 custom-poiter'
                        onClick={e => {
                            redirectSingUp();
                            setStateActiveNow('register');
                        }}
                    >
                        <span className={classLinkActiveRegister}>
                            {translate('page.body.landing.header.button3')}
                        </span>
                    </div>
                </>
            )
        );
    }, [activeNow, isLoggedIn]);

    return (
        <div className='headerDesktop-screen' ref={refHeader}>
            <div className='container-header'>
                <nav className='header d-flex flex-row justify-content-between align-items-center'>
                    <div className='header__left-menu d-flex flex-row align-items-center'>
                        <div
                            className='header__left-menu__logo'
                            onClick={() => setStateActiveNow('')}
                        >
                            <LinkCustom to='/'>
                                <img src={logoTextImage} alt='' />
                            </LinkCustom>
                        </div>
                        <div className='header__left-menu__dropdown flex-shrink-0'>
                            {renderMarketTab()}
                        </div>
                        <div className='header__left-menu__dropdown flex-shrink-0'>
                            {renderTradeTab()}
                        </div>
                        <div className='header__left-menu__dropdown flex-shrink-0'>
                            {renderMoreTab()}
                        </div>
                        <HeaderCoinSearch />
                    </div>

                    <div className='header__right-menu d-flex align-items-center flex-row'>
                        {renderUnLogin()}
                        {renderDepositTab()}
                        {renderWalletLink()}
                        {renderOrderTab()}
                        {renderProfileTab()}
                        <div
                            style={{
                                borderLeft: '1px solid var(--border-color)',
                                marginLeft: 20,
                                paddingLeft: 10,
                                height: 30,
                                display: 'inline-block',
                            }}
                        ></div>
                        <Link to={`${appRouter.announcementDetailURL}/8`}>
                            <SupportIcon className="w-10 h-10" />
                        </Link>
                        <div className='header__left-menu__dropdown flex-shrink-0  '>
                            <div
                                className={classLinkActive('languages')}
                                onMouseEnter={() => setStateActiveNow('languages')}
                                onMouseLeave={() => setStateActiveNow('')}
                                style={{ padding: 8 }}
                            >
                                <span className={classLinkActiveTitleDrop('languages')}>
                                    <img
                                        src={getInfoCurrentLanguage()?.icon}
                                        style={{
                                            width: 42,
                                            height: 42,
                                            padding: '8px 7px',
                                            borderRadius: 50,
                                            backgroundColor: 'var(--border-color)',
                                        }}
                                    />
                                </span>
                                <div
                                    className='header__right-menu__dropdown__wrap__content header__right-menu__dropdown__wrap__content--language'
                                    style={{
                                        marginTop: '7.5px',
                                        marginLeft: -24,
                                        display: activeNow === 'languages' ? 'block' : 'none',
                                    }}
                                >
                                    {LANGUAGES.map((language, index) => (
                                        <div
                                            key={index}
                                            onClick={() => dispatch(changeLanguage(language.code))}
                                            className={getLanguageActiveClassName(language.code)}
                                            style={{
                                                padding: ' 1rem 1.25rem',
                                                fontSize: 'var(--fs-header)',
                                                color: 'white',
                                                borderRadius: 10,
                                            }}
                                        >
                                            <img
                                                src={language.icon}
                                                style={{
                                                    width: '1.5rem',
                                                    objectFit: 'contain',
                                                }}
                                            />
                                            <span
                                                style={{
                                                    marginLeft: '0.5rem',
                                                }}
                                            >
                                                {translate(`page.language.${language.code}` as any)}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>
            </div>
        </div>
    );
};
