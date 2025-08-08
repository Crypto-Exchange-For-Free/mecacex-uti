import { Drawer, Image } from 'antd';
import Logo from 'assets/images/logo-text.svg';
import noUserIcon from 'mobile/assets/images/header/noUser.svg';
import classNames from 'classnames';
import { Link } from 'components/Link';
import { LANGUAGES } from 'constants/index';
import { useTranslate } from 'hooks/useTranslate';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router';
import { KeyLanguage } from 'translations';
import BackIcon from 'assets/icons/BackIcon';
import { CloseOutlined } from '@ant-design/icons';
import { CheckDoneIcon } from 'assets/icons/CheckDoneIcon';
import {
    changeLanguage,
    LanguageCode,
    logoutFetch,
    selectCurrentLanguage,
    selectUserInfo,
    selectUserLoggedIn,
} from '../../../modules';
import arrowRight from 'mobile/assets/icons/arrowRight.svg';
import { HeaderCoinSearch } from 'containers';
import appRouter from 'routes/AppRoute';

const HEADER_SEARCH_ITEM_CAP = 4;

const HeaderComponent: React.FC = () => {
    const userLoggedIn = useSelector(selectUserLoggedIn);
    const user = useSelector(selectUserInfo);
    const history = useHistory();
    const dispatch = useDispatch();
    const translate = useTranslate();
    const currentLanguage = useSelector(selectCurrentLanguage);
    const [isVisibleDrawerHeader, setIsVisibleDrawerHeader] = React.useState(false);
    const [isSettingLanguage, setIsSettingLanguage] = React.useState(false);

    const handleChangeLanguage = (language: LanguageCode) => {
        dispatch(changeLanguage(language));
    };

    const onCloseDrawerHeader = () => {
        setIsVisibleDrawerHeader(false);
        setIsSettingLanguage(false);
    };

    const onOpenDrawerHeader = () => {
        setIsVisibleDrawerHeader(true);
    };

    const openSettingLanguage = () => {
        setIsSettingLanguage(true);
    };

    const closeSettingLanguage = () => {
        setIsSettingLanguage(false);
    };

    const handleLogoutUser = () => {
        dispatch(logoutFetch());
        handleNavigateLink('/login');
    };

    const renderSelectionLanguages = () => {
        return (
            <div className='selection-languages__wrapper'>
                <p>{translate('site.language.text')}</p>
                {LANGUAGES.map(item => {
                    const itemClassName = classNames('selection-languages__item', {
                        ['selection-languages__item--active']: currentLanguage === item.code,
                    });
                    return (
                        <div
                            id={item.code}
                            className={itemClassName}
                            onClick={() => handleChangeLanguage(item.code)}
                        >
                            <span>{translate(`page.language.${item.code}` as KeyLanguage)}</span>
                            {currentLanguage === item.code && <CheckDoneIcon />}
                        </div>
                    );
                })}
            </div>
        );
    };

    const handleNavigateLink = (path: string) => {
        onCloseDrawerHeader();
        setIsSettingLanguage(false);
        history.push(path);
    };

    const menus = [
        // {
        //     text: translate('page.header.navbar.orders'),
        //     logged: true,
        //     onClick: () => handleNavigateLink('/orders'),
        //     icon: arrowRight,
        // },
        // {
        //     text: translate('page.body.landing.header.history'),
        //     logged: true,
        //     onClick: () => handleNavigateLink('/wallets/history'),
        //     icon: arrowRight,
        // },
        {
            text: translate('page.header.navbar.assets'),
            logged: true,
            onClick: () => handleNavigateLink('/wallets'),
            icon: arrowRight,
        },
        // {
        //     text: translate('page.new.competition.earn.assets'),
        //     logged: true,
        //     onClick: () => handleNavigateLink('/wallets/earn'),
        //     icon: arrowRight,
        // },
        {
            text: translate('header.more.dropdown.assetsFee'),
            logged: false,
            onClick: () => handleNavigateLink('/assets-fee'),
            icon: arrowRight,
        },
        {
            text: translate('page.mobile.profileLinks.main.apiKeys'),
            logged: true,
            onClick: () => handleNavigateLink('/api-keys'),
            icon: arrowRight,
        },
        {
            text: translate('page.header.navbar.listing'),
            logged: false,
            onClick: () => handleNavigateLink(appRouter.listing),
            icon: arrowRight,
        },
        {
            text: translate('page.header.navbar.announcement'),
            logged: false,
            onClick: () => handleNavigateLink(appRouter.announcementURL),
            icon: arrowRight,
        },
        // {
        //     text: translate('page.header.navbar.referral'),
        //     logged: false,
        //     onClick: () => handleNavigateLink(appRouter.referral),
        //     icon: arrowRight,
        // },
        {
            text: translate('page.header.navbar.presale'),
            logged: false,
            onClick: () => handleNavigateLink(appRouter.preSaleUrl),
            icon: arrowRight,
        },
        {
            text: translate('page.new.competition'),
            logged: false,
            onClick: () => handleNavigateLink(appRouter.competitionUrl),
            icon: arrowRight,
        },
        {
            text: translate('site.language.text'),
            logged: false,
            onClick: openSettingLanguage,
            icon: arrowRight,
            isLanguage: true,
        },
        {
            text: translate('page.mobile.support.user'),
            logged: false,
            onClick: () => handleNavigateLink(`${appRouter.announcementDetailURL}/8`),
            icon: arrowRight,
        },
    ];

    const renderHeaderAvatar = React.useCallback(() => {
        return (
            <div
                className='pg-mobile-cpn-header__account__avatar'
                onClick={onOpenDrawerHeader}
                style={{ borderColor: user.email ? 'var(--green)' : 'rgba(103, 113, 133, 1)' }}
            >
                {user.email ? (
                    <div className='pg-mobile-cpn-header__account__avatar__letter'>
                        {user.email[0].toUpperCase()}
                    </div>
                ) : (
                    <img
                        src={noUserIcon}
                        alt='icon'
                        className='pg-mobile-cpn-header__account__avatar__icon'
                    />
                )}
            </div>
        );
    }, [user]);
    const renderDrawerMenu = () => {
        return (
            <>
                {!userLoggedIn && (
                    <div className='drawer-item__login-register'>
                        <div className='header-login' onClick={() => handleNavigateLink('/login')}>
                            {translate('page.mobile.header.signIn')}
                        </div>
                        <div
                            className='header-register'
                            onClick={() => handleNavigateLink('/register')}
                        >
                            {translate('page.mobile.home.signIn.register')}
                        </div>
                    </div>
                )}
                {userLoggedIn && (
                    <div
                        onClick={() => handleNavigateLink('/profile')}
                        className='drawer-item__user'
                    >
                        <div className='drawer-item__user-wrapper'>
                            <div className='drawer-item__user-avatar'>
                                {user.email[0].toUpperCase()}
                            </div>
                            <p className='drawer-item__user-email'>
                                {translate('page.header.navbar.profile')}
                            </p>
                        </div>
                        <Image width={8} preview={false} src={arrowRight} />
                    </div>
                )}

                {menus
                    .filter(menu => menu.logged)
                    .map((menu, index) => {
                        const headerLinkClass = classNames('drawer-item__header-link', {
                            'header-link-language': menu.isLanguage,
                        });

                        return (
                            <React.Fragment key={index}>
                                {(!menu.logged || userLoggedIn === menu.logged) && (
                                    <div className={headerLinkClass} onClick={menu.onClick}>
                                        {menu.text}
                                        {!menu.isLanguage ? (
                                            <Image width={8} preview={false} src={menu.icon} />
                                        ) : (
                                            <span>
                                                {translate(
                                                    `page.language.${currentLanguage}` as KeyLanguage,
                                                )}
                                            </span>
                                        )}
                                    </div>
                                )}
                            </React.Fragment>
                        );
                    })}
                <div className='drawer-wrapper__public'>
                    {menus
                        .filter(menu => !menu.logged)
                        .map((menu, index) => (
                            <React.Fragment key={index}>
                                {(!menu.logged || userLoggedIn === menu.logged) && (
                                    <div
                                        className={`drawer-item__header-link ${
                                            !menu.isLanguage ? '' : 'header-link-language'
                                        }`}
                                        onClick={menu.onClick}
                                    >
                                        {menu.text}
                                        {!menu.isLanguage ? (
                                            <Image width={8} preview={false} src={menu.icon} />
                                        ) : (
                                            <span>
                                                {translate(
                                                    `page.language.${currentLanguage}` as KeyLanguage,
                                                )}
                                            </span>
                                        )}
                                    </div>
                                )}
                            </React.Fragment>
                        ))}
                </div>
            </>
        );
    };
    return (
        <div className='pg-mobile-cpn-header'>
            <div className='pg-mobile-cpn-header__inner'>
                <Link to='/' className='pg-mobile-cpn-header__logo'>
                    <img src={Logo} alt='' className='pg-logo__img' />
                </Link>
                <div className='pg-mobile-cpn-header__coin-search'>
                    <HeaderCoinSearch searchItemCap={HEADER_SEARCH_ITEM_CAP} />
                </div>
                <div className='pg-mobile-cpn-header__account d-flex align-items-center'>
                    {renderHeaderAvatar()}
                </div>
            </div>
            <Drawer
                visible={isVisibleDrawerHeader}
                onClose={onCloseDrawerHeader}
                className='drawer-wrapper'
                closeIcon={
                    isSettingLanguage ? (
                        <BackIcon
                            onClick={e => {
                                e.stopPropagation();
                                closeSettingLanguage();
                            }}
                        />
                    ) : (
                        <CloseOutlined />
                    )
                }
            >
                <div className='drawer-scroll'>
                    {!isSettingLanguage ? renderDrawerMenu() : renderSelectionLanguages()}
                </div>

                {userLoggedIn && (
                    <div className='drawer-item__logout'>
                        <button onClick={handleLogoutUser}>
                            {translate('page.header.navbar.logout')}
                        </button>
                    </div>
                )}
            </Drawer>
        </div>
    );
};

export const Header = React.memo(HeaderComponent);
