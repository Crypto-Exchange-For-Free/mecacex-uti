//import CoinMarketCapIcon from 'assets/icons/CoinMarketCapIcon';
//import Coinpare from 'assets/icons/Coinpare';
import { logoTextImage } from 'assets';
import { DiscordIcon } from 'components/Icons/DiscordIcon';
//import FacebookIcon from 'components/Icons/FacebookIcon';
import TelegramIcon from 'components/Icons/TelegramIcon';
import XIcon from 'components/Icons/XIcon';
import LinkCustom from 'components/LinkCustom';
import { useTranslate } from 'hooks/useTranslate';
import * as React from 'react';
import { useState } from 'react';
import { useHistory } from 'react-router-dom';
import appRouter from 'routes/AppRoute';

export const Footer: React.FC = Props => {
    const history = useHistory();
    const translate = useTranslate();

    const [emailAddress, setemailAddress] = useState('');

    const inputEmail = (e: any) => {
        setemailAddress(e.target.value);
    };

    const sendEmail = () => {
        const valueEmail = emailAddress;
        // do something
        setemailAddress(valueEmail);
    };

    if (history.location.pathname.startsWith('/confirm')) {
        return <React.Fragment />;
    }

    return (
        <React.Fragment>
            {renderFooterDesktop(inputEmail, sendEmail, emailAddress, translate)}
        </React.Fragment>
    );
};

const renderFooterDesktop = (inputEmail, sendEmail, emailAddress, translate) => {
    // const valueInput: string = emailAddress;
    const [emailInform, setEmailInform] = useState('');

    return (
        <div className='footerDesktop-screen'>
            <div className='container-footer-screen'>
                <div className='footer d-flex flex-row justify-content-between '>
                    <div className='footer__logo'>
                        <LinkCustom className='footer__logo__img' to='/'>
                            <img src={logoTextImage} alt='logo-text' />
                        </LinkCustom>
                        <p
                            className='footer__info__item mt-5 mb-5'
                            style={{ display: 'block', margin: 0 }}
                        >
                            {translate('page.footer.desc.info.textOneLine')}
                        </p>
                    </div>

                    <div className='footer__info'>
                        <p className='footer__info__title'>
                            {translate('page.footer.info.title.serviceSupport')}
                        </p>
                        <p className='footer__info__item'>
                            <LinkCustom to='/coin-fee'>
                                {/* <GiGasPump className="footer__info__item__icon" />{' '} */}
                                {translate('page.footer.serviceSupport.assetFee.link')}
                            </LinkCustom>
                        </p>
                        <p className='footer__info__item'>
                            <LinkCustom to='/listing'>
                                {/* <GiNewspaper className="footer__info__item__icon" />{' '} */}
                                {translate('page.footer.serviceSupport.submitTradeListing.link')}
                            </LinkCustom>
                        </p>
                        <p className='footer__info__item'>
                            <LinkCustom to={appRouter.announcementURL}>
                                {/* <GiNewspaper className="footer__info__item__icon" />{' '} */}
                                {translate('page.footer.serviceSupport.announcements.link')}
                            </LinkCustom>
                        </p>
                        <p className='footer__info__item'>
                            <a href='https://api.mecacex.com/' target='blank'>
                                {/* <FaElementor className="footer__info__item__icon" />{' '} */}
                                {translate('page.footer.serviceSupport.APIDocumentation.link')}
                            </a>
                        </p>
                    </div>
                    <div className='footer__news'>
                        <p className='footer__info__title'>
                            {translate('page.footer.info.title.contact')}
                        </p>
                        <p className='footer__info__item'>
                            <a
                                href='#'
                            >
                                {translate('page.footer.contact.aboutus.text')}
                            </a>
                        </p>
                        <p className="footer__info__item">
							<LinkCustom
                                to='/news/detail/8'
                            >
                                {translate('page.footer.contact.email.text')}
							</LinkCustom>
						</p>
                        <p className="footer__info__item">
							<LinkCustom
                                to='/meca-team'
                            >
                                {translate('page.footer.contact.ourTeam.text')}
							</LinkCustom>
						</p>
                        {/* <p className="footer__info__item">
							<a href="https://coinpare.io/exchange/mecacex" target="blank">
								<GiChart className="footer__info__item__icon" /> Coinpare
							</a>
						</p> */}

                        {/* <p className="footer__info__item">
							<a href="https://blockspot.io/exchange/mecacex/" target="blank">
								{translate('page.footer.quickLinks.blockspot.link')}
							</a>
						</p> */}
                        {/* <p className='footer__info__item'>
                            <a
                                href='https://miningpoolstats.stream/mecacex_exchange'
                                target='blank'
                            >
                                {translate('page.footer.quickLinks.miningpoolstats.link')}
                            </a>
                        </p> */}
                    </div>

                    <div className='footer__info'>
                        <p className='footer__info__title'>
                            {translate('page.footer.info.title.stayInformed')}
                        </p>
                        <p className='footer__info__description'>
                            {translate('page.footer.stayInformed.description1') +
                                ' ' +
                                translate('page.footer.stayInformed.description2')}
                        </p>
                        <div className='footer__info__field-email'>
                            <input
                                placeholder={translate('page.footer.stayInformed.inputPlaceholder')}
                                type='text'
                                value={emailInform}
                                onChange={e => setEmailInform(e.target.value)}
                            />
                            <button>{translate('page.footer.stayInformed.button')}</button>
                        </div>

                        <div className='footer__news__list-icon '>
                            <div
                                className='footer__info__title footer__news__list-icon__item'
                                style={{ marginTop: '2rem' }}
                            >
                                {translate('page.footer.info.title.followUs')}
                            </div>
                            <div className='footer__news__list-icon__item'>
                                <a href='https://x.com/MecaCex_Com' target='blank'>
                                    <XIcon />
                                </a>
                            </div>
                            {/* <div className="footer__news__list-icon__item  ">
								<a href="https://www.facebook.com/mecacex" target="blank">
									<FacebookIcon />
								</a>
							</div> */}
                            <div className='footer__news__list-icon__item  '>
                                <a href='https://discord.gg/pShAKVD2Mq' target='blank'>
                                    <DiscordIcon color='white' />
                                </a>
                            </div>
                            <div className='footer__news__list-icon__item  '>
                                <a href='https://t.me/MecaCEX_Com/' target='blank'>
                                    <TelegramIcon />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <div className='white-line'></div>
                <p className='footer__copyright'>{translate('page.footer.copyright.text')}</p>
            </div>
        </div>
    );
};
