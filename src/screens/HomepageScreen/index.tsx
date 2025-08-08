import { home, homeComunityBannerImage } from 'assets';
import { setDocumentTitle } from 'helpers';
import { useTranslate } from 'hooks/useTranslate';
import React from 'react';
import { FaDiscord, FaTelegramPlane, FaTwitter } from 'react-icons/fa';
import LazyLoad from 'react-lazyload';
import { HomeBanner } from './containers/HomeBanner';
import HomeTrading from './containers/HomeTrading';
import TextLinearSlider from 'containers/Announcement/TextLinearSlider';
import { ActivityList } from 'containers/Announcement/ActivityList';
import { useFetchEvents } from 'hooks/useFetchEvent';

export const HomepageScreen = () => {
    const translate = useTranslate();
    useFetchEvents();

    setDocumentTitle(translate('page.homepage.title'));

    React.useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    function RenderNewIntroduction() {
        return (
            <div className='home-introduction'>
                <div className='home-introduction__title'>
                    {translate('page.homepage.introduction.title')}
                </div>
                <div className='home-introduction__subtitle'>
                    {translate('page.homepage.introduction.subtitle')}
                </div>

                <div className='home-introduction__list'>
                    <div
                        className='home-introduction__list__item'
                        style={{
                            flexBasis: '62.2%',
                            backgroundImage: `url(${home.introBackground1})`,
                            backgroundRepeat: 'no-repeat',
                            backgroundSize: 'cover',
                        }}
                    >
                        <div className='home-introduction__list__item__title'>
                            {translate('page.homepage.introduction.item1.title')}
                        </div>
                        <div className='home-introduction__list__item__description'>
                            {translate('page.homepage.introduction.item1.subtitle')}
                        </div>
                        <img
                            src={home.introImage1}
                            alt=''
                            className='home-introduction__list__item__image'
                        />
                    </div>
                    <div
                        className='home-introduction__list__item'
                        style={{ flexBasis: '35.8%', backgroundColor: 'rgba(51, 53, 69, 1)' }}
                    >
                        <div className='home-introduction__list__item__title'>
                            {translate('page.homepage.introduction.item2.title')}
                        </div>
                        <div className='home-introduction__list__item__description'>
                            {translate('page.homepage.introduction.item2.subtitle')}
                        </div>
                        <img
                            src={home.introImage2}
                            alt=''
                            className='home-introduction__list__item__image'
                            style={{ right: 0 }}
                        />
                    </div>
                    <div
                        className='home-introduction__list__item'
                        style={{
                            flexBasis: '35.8%',
                            background: 'linear-gradient(180deg, #3ACC8A 0%, #286B4C 100%)',
                        }}
                    >
                        <div
                            className='home-introduction__list__item__title'
                            style={{ color: 'var(--system-text-white-color) !important' }}
                        >
                            {translate('page.homepage.introduction.item3.title')}
                        </div>
                        <div
                            className='home-introduction__list__item__description'
                            style={{
                                width: '50%',
                                color: 'var(--system-text-white-color) !important',
                            }}
                        >
                            {translate('page.homepage.introduction.item3.subtitle')}
                        </div>
                        <img
                            src={home.introImage3}
                            alt=''
                            className='home-introduction__list__item__image'
                            style={{ right: -2, top: '34%' }}
                        />
                    </div>
                    <div
                        className='home-introduction__list__item'
                        style={{
                            flexBasis: '62.2%',
                            backgroundColor: 'rgba(35, 37, 48, 1)',
                            justifyContent: 'flex-start',
                        }}
                    >
                        <div className='home-introduction__list__item__title'>
                            {translate('page.homepage.introduction.item4.title')}
                        </div>
                        <div className='home-introduction__list__item__description'>
                            {translate('page.homepage.introduction.item4.subtitle')}
                        </div>
                        <img
                            src={home.introImage4}
                            alt=''
                            className='home-introduction__list__item__image'
                            style={{ transform: 'translate(56px, -25px)' }}
                        />
                    </div>
                </div>
            </div>
        );
    }

    function renderQRCode() {
        const downloads = [
            {
                url: '#',
                label: 'App Store',
                iconUrl: home.apple,
            },
            {
                url: '#',
                label: 'Android APK',
                iconUrl: home.android,
            },
            {
                url: '#',
                label: 'Google Play',
                iconUrl: home.googlePlay,
            },
            {
                url: 'https://api.mecacex.com/',
                label: 'API',
                iconUrl: home.api,
            },
        ];

        return (
            <div className='home-qr-code'>
                <div style={{ width: '55%' }}>
                    <div className='home-qr-code__title'>
                        {translate('page.homepage.homeQrCode.title')}
                    </div>
                    <div className='home-qr-code__sub-title'>
                        {translate('page.homepage.homeQrCode.subtitle')}
                    </div>
                    <div className='home-qr-code__code-image'>
                        <img src={home.qrCode} alt='qur-code' />
                        <div className='home-qr-code__code-image__description'>
                            <div className='home-qr-code__code-image__description__download'>
                                {translate('page.homepage.qr.download')}
                            </div>
                            <div className='home-qr-code__code-image__description__platform'>
                                {translate('page.homepage.qr.platform')}
                            </div>
                        </div>
                    </div>
                    <div className='home-qr-code__download'>
                        {downloads.map(item => (
                            <a
                                key={item.label}
                                className='home-qr-code__download__button'
                                href={item.url}
                                target='blank'
                            >
                                <img
                                    src={item.iconUrl}
                                    alt=''
                                    className='home-qr-code__download__button__icon'
                                />
                                <div className='home-qr-code__download__button__label'>
                                    {item.label}
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
                <div className='home-qr-code__canvas'>
                    <div className='home-qr-code__canvas__gradient'></div>
                    <img src={home.canvas} />
                </div>
            </div>
        );
    }

    const renderCommunity = () => {
        const communityList = [
            {
                name: 'Telegram',
                icon: <FaTelegramPlane />,
                url: 'https://t.me/MecaCEX_Com/',
            },
            // {
            // 	name: 'Facebook',
            // 	icon: <FaFacebookF />,
            // 	url: 'https://mecacex.com'
            // },
            {
                name: 'Twitter',
                icon: <FaTwitter />,
                url: 'https://x.com/MecaCex_Com',
            },
            {
                name: 'Discord',
                icon: <FaDiscord />,
                url: 'https://discord.gg/pShAKVD2Mq',
            },
            // {
            // 	name: 'Linkedin',
            // 	icon: <FaLinkedinIn />,
            // 	url: 'https://mecacex.com'
            // },
        ];

        return (
            <div className='home-community'>
                {/* <div className="home-community-item row">
					<div className="home-community-item-title">{translate('page.homepage.community.embark')}</div>

					<div className="home-community-item-description">{translate('page.homepage.community.description')}</div>

					<button className="home-community-item-btn-trade" onClick={() => history.push(appRouter.defaultMarket)}>
						{translate('page.homepage.community.tradeButton')}
					</button>
				</div>

				<div className="home-community-item">
					<div className="home-community-item-title">{translate('page.homepage.community.join')}</div>
					<div className="home-community-item-description">{translate('page.homepage.community.about')} </div>

					<div className="home-community-item-socials">
						<a className="home-community-item-socials-item" href="https://t.me/mecacex_Office" target="blank">
							Telegram
							<img src={home.telegram} alt="telegram-icon"></img>
						</a>

						<a className="home-community-item-socials-item" href="https://twitter.com/therealmecacex" target="blank">
							Twitter
							<img src={home.x} alt="telegram-icon"></img>
						</a>
						<a className="home-community-item-socials-item" href="https://discord.gg/uBHmxRenJt" target="blank">
							Discord
							<img src={home.discord} alt="telegram-icon"></img>
						</a>
					</div>
				</div> */}

                <div className='home-community__body'>
                    <img
                        src={homeComunityBannerImage}
                        alt='homeComunityBanner'
                        className='home-community__body__banner'
                    />
                    <div className='home-community__body__title'>
                        {translate('page.homepage.community.title')}
                    </div>
                    <div className='home-community__body__list'>
                        {communityList.map(item => (
                            <a key={item.name} href={item.url} target='_blank'>
                                <div className='home-community__body__list__item'>
                                    <div className='home-community__body__list__item__name'>
                                        {item.name.toUpperCase()}
                                    </div>
                                    <div className='home-community__body__list__item__icon'>
                                        {item.icon}
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        );
    };
    return (
        <div className='homepage-desktop-screen'>
            <div className='container-fluid'>
                <HomeBanner />
                <TextLinearSlider />
                <ActivityList />
                <HomeTrading />
            </div>
            <LazyLoad height={200} once>
                {/* <div className="container-fluid">{renderIntroduction()}</div> */}
                <div className='container-fluid'>{RenderNewIntroduction()}</div>
            </LazyLoad>
            <LazyLoad height={200} once>
                <div className='container-fluid'>{renderQRCode()}</div>
            </LazyLoad>
            <LazyLoad height={200} once>
                {renderCommunity()}
            </LazyLoad>
        </div>
    );
};
