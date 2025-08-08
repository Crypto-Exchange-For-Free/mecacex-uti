import { home } from 'assets';
import { useTranslate } from 'hooks/useTranslate';
import { selectUserLoggedIn } from 'modules';
import React from 'react';
import { useSelector } from 'react-redux';
import appRouter from 'routes/AppRoute';
export const HomeBanner = () => {
    // selectors
    const loggedIn = useSelector(selectUserLoggedIn);
    // states
    const [registerInput, setEmailInput] = React.useState('');

    //  hooks custom
    const translate = useTranslate();
    return (
        <div className='home-banner row justify-content-between'>
            <div className='home-banner__title col-md-7 col-xl-6'>
                <div className='home-banner__title--heading'>
                    <div>
                        <span style={{ color: 'var(--main-color)' }}>150K+ </span>
                        {translate('page.homepage.banner.title1')}
                    </div>
                    <div>{translate('page.homepage.banner.title2')}</div>
                </div>
                <div className='home-banner__title--sub-title'>
                    {translate('page.homePage.banner.subtitle3')}
                </div>
                {/* <div className="home-banner__title__separator" /> */}
                {loggedIn ? (
                    <button
                        className='btn-trade'
                        onClick={() => appRouter.navigate(appRouter.marketURL)}
                    >
                        {translate('page.homePage.banner.btn.trade')}
                    </button>
                ) : (
                    <div className='register-wrapper'>
                        <React.Fragment>
                            <input
                                className='register-input'
                                value={registerInput}
                                onChange={e => setEmailInput(e.target.value)}
                                type='email'
                                placeholder={translate(
                                    'page.homePage.banner.btn.register.placeholder',
                                )}
                            />

                            <button
                                className='register-btn'
                                onClick={() =>
                                    appRouter.navigate({
                                        pathname: appRouter.register,
                                        state: {
                                            email: registerInput,
                                        },
                                    })
                                }
                            >
                                {translate('page.homePage.banner.btn.register')}
                            </button>
                        </React.Fragment>
                    </div>
                )}
            </div>
            <div className='home-banner-logo col-md-5 col-xl-6'>
                <img src={home.logo} alt='logo-icon' className='home-banner-logo__icon' />
                <img src={home.logoGif} alt='logo-gif' className='home-banner-logo__gif' />
            </div>
        </div>
    );
};
