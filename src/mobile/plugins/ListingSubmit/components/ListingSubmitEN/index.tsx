import React from 'react';
import AvatarSVG from 'assets/images/listingSubmit/TechLeadAvatar.jpg';
import TelegramSVG from 'assets/images/listingSubmit/telegram.svg';
import { DiscordIcon } from 'assets/icons/DiscordIcon';

const ListingSubmitMobileEN: React.FC = () => {
    return (
        <>
            <div className='listing-submit-mobile__body'>
                <div className='listing-submit-mobile__body__header'>
                    <h4>MecaCEX Asset Listing</h4>
                    <p className='listing-submit-mobile__hightline listing-submit-mobile__body__header__label'>
                        Integration Fee:
                    </p>
                    <p className='listing-submit-mobile__body__header__price'>$499 USDT</p>
                </div>
                <div className='listing-submit-mobile__content'>
                    <div className='listing-submit-mobile__content__header'>
                        <div className='listing-submit-mobile__content__title'>Liquidity Requirement:</div>
                        <div className='listing-submit-mobile__content__description'>
                            Each spot market requires a liquidity pool with at least $400 total value locked.
                        </div>
                    </div>
                    <div className='listing-submit-mobile__content__body'>
                        <>
                            <div className='listing-submit-mobile__content__sub__title'>Requirements</div>
                            <ul className='listing-submit-mobile__content__sub__description'>
                                <li>
                                    You must NOT be currently conducting or planning an ICO through our platform.
                                </li>
                                <li>
                                    You must maintain an active community on Telegram or Discord.
                                </li>
                                <li>
                                    A clear, informative website explaining your project and asset is required.
                                </li>
                                <li>
                                    No false advertising or associations with non-existent products.
                                </li>
                                <li>A block explorer is required (not applicable to tokens).</li>
                                <li>An official Twitter account is mandatory.</li>
                                <li>
                                    Any released software must pass a security review.
                                </li>
                                <li>
                                    For tokens, there should be no transfer taxes. Buy & Sell taxes are allowed as long as they are reasonable. Any tax changes post-listing may lead to delisting.
                                </li>
                            </ul>
                        </>
                        <>
                            <div className='listing-submit-mobile__content__sub__title'>What You Get</div>
                            <ul className='listing-submit-mobile__content__sub__description'>
                                <li>
                                    Up to 2 markets, with your choice of base pairs (BTC, LTC, ETH, BNB, USDC, USDT, DOGE, MECA).
                                </li>
                                <li>Announcements on Twitter, Telegram, Discord, and our News Blog.</li>
                                <li>
                                    A 2-day free advertisement spot on the highlighted assets list.
                                </li>
                                <li>
                                    Free technical support, wallet, and information updates.
                                </li>
                                <li>
                                    Basic automatic market making (AMM) to support liquidity in your markets using the provided liquidity.
                                </li>
                                <li>
                                    Your data is shared with various aggregator websites like CoinGecko, CoinMarketCap, Cryptorank, and more. You may need to notify them of your listing if not automatically associated.
                                </li>
                            </ul>
                        </>
                        <>
                            <div className='listing-submit-mobile__content__sub__title'>
                                Integration Timeline
                            </div>
                            <ul className='listing-submit-mobile__content__sub__description'>
                                <li>Tokens: 2 to 4 days</li>
                                <li>Native Assets: 7 to 14 days</li>
                                <li>New software may take longer for security review.</li>
                                <li>
                                    Extra time may be required for any necessary programming to integrate your asset into our systems.
                                </li>
                            </ul>
                        </>
                    </div>
                </div>
            </div>
            <div className='listing-submit-mobile__footer'>
                <h4 className='listing-submit-mobile__footer__title'>
                    If you have any questions or are ready to list your asset, please contact our
                    official listing manager:
                </h4>
                <div className='listing-submit-mobile__card'>
                    <div className='listing-submit-mobile__card__content'>
                        <img
                            src={AvatarSVG}
                            alt=''
                            className='listing-submit-mobile__card__content__avatar'
                        />
                        <div className='listing-submit-mobile__card-content__details'>
                            <div className='listing-submit-mobile__card__content__name'>Lee Tae Jong (태종)</div>
                            <div className='listing-submit-mobile__card__content__role'>
                                Developer / New Listings
                            </div>
                        </div>
                    </div>
                    <div className='listing-submit-mobile__buttons'>
                        <a
                            href='https://discordapp.com/users/1295558988141822006'
                            target='_blank'
                            className='listing-submit-mobile__button'
                        >
                            <DiscordIcon />
                            Discord
                        </a>
                        <a
                            href='https://t.me/LeeJong_MecaCEX'
                            target='_blank'
                            className='listing-submit-mobile__button'
                        >
                            <img src={TelegramSVG} alt='' />
                            Telegram
                        </a>
                    </div>
                </div>
                <div className='listing-submit-mobile__info'>
                    <div className='listing-submit-mobile__content__description'>
                        If your project doesn't meet the requirements, please do not submit an application. Approval is not guaranteed. If declined, you will receive a refund.
                    </div>
                    <div className='listing-submit-mobile__content__description'>
                        MecaCEX offers the trading platform only and does not guarantee trading performance. Attracting traders is your responsibility.
                    </div>
                    <div className='listing-submit-mobile__content__description'>
                        * We reserve the right to change prices at any time. However, price changes will not affect users who have already paid.
                    </div>
                    <div className='listing-submit-mobile__content__description'>
                        <strong>Delisting Policy: </strong>
                        We reserve the right to delist any asset at any time. Common reasons for delisting include non-functional websites, explorers, abandoned projects, or inactive blockchains. We do not enforce minimum volume requirements, but assets with minimal or zero volume across multiple markets may see the least-performing market closed.
                    </div>
                </div>
            </div>
        </>
    );
};

export default ListingSubmitMobileEN;
